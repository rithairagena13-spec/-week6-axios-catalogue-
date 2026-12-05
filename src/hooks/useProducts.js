
import { useEffect, useState } from 'react'
import {
  getProducts,
  getCategories,
  getProductsByCategory,
  searchProducts,
} from '../api/products'

export default function useProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [total, setTotal] = useState(0)
  const [skip, setSkip] = useState(0)

  useEffect(() => {
    Promise.all([getCategories(), getProducts()])
      .then(([categoryData, productData]) => {
        setCategories(categoryData)
        setProducts(productData.products)
        setTotal(productData.total)
        setSkip(productData.products.length)
      })
      .catch(() => setError('Unable to load catalogue.'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    const timer = setTimeout(async () => {
      if (!search.trim()) return

      try {
        setLoading(true)
        setError('')
        const data = await searchProducts(search, controller.signal)
        setProducts(data.products)
        setTotal(data.total)
        setSkip(data.products.length)
      } catch (err) {
        if (err.code !== 'ERR_CANCELED') {
          setError('Search failed. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 400)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [search])

  const loadProducts = async (reset = true, selectedCategory = category) => {
    try {
      setLoading(true)
      setError('')

      const offset = reset ? 0 : skip
      const data = selectedCategory === 'all'
        ? await getProducts(12, offset)
        : await getProductsByCategory(selectedCategory, 12, offset)

      setProducts(old => reset ? data.products : [...old, ...data.products])
      setTotal(data.total)
      setSkip(offset + data.products.length)
    } catch {
      setError('Unable to load products.')
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryChange = value => {
    setCategory(value)
    setSearch('')
    setSkip(0)
    loadProducts(true, value)
  }

  const handleSearch = value => {
    setSearch(value)
    setSkip(0)
  }

  return {
    products,
    categories,
    search,
    setSearch: handleSearch,
    category,
    setCategory: handleCategoryChange,
    loading,
    error,
    total,
    skip,
    loadProducts,
  }
}
