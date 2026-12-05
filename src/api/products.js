
import apiClient from './client'

export const getProducts = async (limit = 12, skip = 0) => {
  const { data } = await apiClient.get('/products', {
    params: { limit: 0 },
  })

  const reversedProducts = [...data.products].reverse()

  return {
    ...data,
    products: reversedProducts.slice(skip, skip + limit),
  }
}

export const getCategories = async () => {
  const { data } = await apiClient.get('/products/category-list')
  return data
}

export const getProductsByCategory = async (slug, limit = 12, skip = 0) => {
  const { data } = await apiClient.get(`/products/category/${slug}`, {
    params: { limit, skip },
  })

  return data
}

export const searchProducts = async (query, signal) => {
  const { data } = await apiClient.get('/products/search', {
    params: { q: query },
    signal,
  })

  return data
}

export const getProduct = async (id) => {
  const { data } = await apiClient.get(`/products/${id}`)
  return data
}
