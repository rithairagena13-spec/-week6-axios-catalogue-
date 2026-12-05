
import { useState } from 'react'
import useProducts from './hooks/useProducts'
import ProductCard from './components/ProductCard'
import ProductDialog from './components/ProductDialog'
import LoadingSkeleton from './components/LoadingSkeleton'
import ErrorMessage from './components/ErrorMessage'

export default function App() {
  const {
    products,
    categories,
    search,
    setSearch,
    category,
    setCategory,
    loading,
    error,
    total,
    skip,
    loadProducts,
  } = useProducts()

  const [selectedProductId, setSelectedProductId] = useState(null)

  return (
    <main className="min-h-screen bg-[#F7F3EE] text-[#302833]">
      <nav className="bg-[#35263D] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#B7654B] flex items-center justify-center font-bold text-xl">
              S
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">ShopSpace</h1>
              <p className="text-xs text-[#D8CDD9] tracking-widest uppercase">
                Curated collections
              </p>
            </div>
          </div>
          <span className="hidden sm:block text-sm text-[#D8CDD9]">
            Discover something exceptional.
          </span>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B7654B]">
            The ShopSpace collection
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-3 text-[#35263D]">
            Find your next favorite.
          </h2>
          <p className="text-[#8A817C] mt-4 max-w-xl leading-relaxed">
            Explore a carefully presented collection of products selected
            for your everyday lifestyle.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E7DED6] p-4 md:p-5 mb-10 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A817C] mb-2">
                Search collection
              </label>
              <input
                type="search"
                placeholder="What are you looking for?"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-[#F7F3EE] border border-[#E7DED6] rounded-xl px-5 py-3.5 outline-none focus:border-[#B7654B] focus:ring-2 focus:ring-[#B7654B]/15 transition"
              />
            </div>

            <div className="md:w-64">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A817C] mb-2">
                Browse by category
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-[#F7F3EE] border border-[#E7DED6] rounded-xl px-5 py-3.5 outline-none focus:border-[#B7654B] focus:ring-2 focus:ring-[#B7654B]/15 transition"
              >
                <option value="all">All Categories</option>
                {categories.map(item => (
                  <option key={item} value={item}>
                    {item.replaceAll('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-xl font-bold text-[#35263D]">
              Explore our products
            </h3>
            <p className="text-sm text-[#8A817C] mt-1">
              Discover products worth adding to your collection.
            </p>
          </div>
          <span className="text-sm text-[#8A817C]">
            {products.length} of {total} products loaded
          </span>
        </div>

        {error ? (
          <ErrorMessage
            message={error}
            onRetry={() => loadProducts(true)}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {loading
                ? Array.from({ length: 12 }, (_, i) => (
                    <LoadingSkeleton key={i} />
                  ))
                : products.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onClick={() => setSelectedProductId(product.id)}
                    />
                  ))}
            </div>

            {!loading && !products.length && (
              <div className="text-center py-20 bg-white rounded-2xl border border-[#E7DED6]">
                <h3 className="text-xl font-bold text-[#35263D]">
                  No products found
                </h3>
                <p className="text-[#8A817C] mt-2">
                  Try another search or category.
                </p>
              </div>
            )}

            {!loading && !search && skip < total && (
              <div className="flex justify-center mt-12">
                <button
                  onClick={() => loadProducts(false)}
                  className="bg-[#35263D] hover:bg-[#493650] text-white font-semibold px-9 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Load More Products
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <footer className="border-t border-[#E7DED6] bg-white mt-16">
        <div className="max-w-7xl mx-auto px-6 py-7 flex flex-col sm:flex-row justify-between gap-3 text-sm text-[#8A817C]">
          <p>© 2026 ShopSpace. All rights reserved.</p>
          <p>Thoughtfully curated. Simply yours.</p>
        </div>
      </footer>

      <ProductDialog
        productId={selectedProductId}
        onClose={() => setSelectedProductId(null)}
      />
    </main>
  )
}
