
import { useEffect, useRef, useState } from 'react'
import { getProduct } from '../api/products'

export default function ProductDialog({ productId, onClose }) {
  const dialogRef = useRef(null)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(Boolean(productId))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!productId) return

    let cancelled = false
    const dialog = dialogRef.current

    dialog?.showModal()

    getProduct(productId)
      .then(data => {
        if (!cancelled) setProduct(data)
      })
      .catch(() => {
        if (!cancelled) {
          setError('Unable to load product details.')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true

      if (dialog?.open) {
        dialog.close()
      }
    }
  }, [productId])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="w-[90%] max-w-3xl rounded-3xl p-0 backdrop:bg-[#35263D]/70 shadow-2xl"
    >
      <div className="bg-white">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E7DED6]">
          <h2 className="text-xl font-bold text-[#35263D]">
            Product Details
          </h2>

          <button
            onClick={() => dialogRef.current?.close()}
            className="w-9 h-9 rounded-full bg-[#F7F3EE] text-[#35263D] hover:bg-[#E7DED6] transition"
            aria-label="Close dialog"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {loading && (
            <p className="text-center py-12 text-[#8A817C]">
              Loading product details...
            </p>
          )}

          {error && (
            <p className="text-center py-12 text-[#B7654B]">
              {error}
            </p>
          )}

          {product && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-[#F7F3EE] rounded-2xl p-6 flex items-center justify-center">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-72 object-contain"
                />
              </div>

              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B7654B]">
                  {product.category?.replaceAll('-', ' ')}
                </span>

                <h3 className="text-2xl font-bold text-[#35263D] mt-3">
                  {product.title}
                </h3>

                <p className="text-[#8A817C] text-sm leading-relaxed mt-4">
                  {product.description}
                </p>

                <p className="text-3xl font-bold text-[#35263D] mt-6">
                  ${product.price?.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>

                <div className="border-t border-[#E7DED6] mt-6 pt-5 space-y-3 text-sm">
                  <p className="text-[#8A817C]">
                    Brand:{' '}
                    <span className="font-semibold text-[#35263D]">
                      {product.brand || 'Not specified'}
                    </span>
                  </p>

                  <p className="text-[#8A817C]">
                    Rating:{' '}
                    <span className="font-semibold text-[#B7654B]">
                      ★ {product.rating}
                    </span>
                  </p>

                  <p className="text-[#8A817C]">
                    Stock:{' '}
                    <span className="font-semibold text-[#35263D]">
                      {product.stock} available
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
