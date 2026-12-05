
export default function ProductCard({ product, onClick }) {
  const { title, thumbnail, price, rating, category } = product

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      }}
      className="group bg-white rounded-2xl border border-[#E7DED6] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      <div className="h-56 bg-[#F7F3EE] flex items-center justify-center p-6 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B7654B]">
          {category.replaceAll('-', ' ')}
        </span>

        <h3 className="font-semibold text-lg text-[#35263D] mt-3 min-h-14 line-clamp-2 group-hover:text-[#B7654B] transition-colors">
          {title}
        </h3>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#E7DED6]">
          <p className="text-xl font-bold text-[#35263D]">
            ${price.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>

          <span className="flex items-center gap-1 text-sm font-semibold text-[#B7654B]">
            <span>★</span>
            {rating}
          </span>
        </div>

        <p className="text-xs text-[#8A817C] mt-4">
          View product details →
        </p>
      </div>
    </article>
  )
}
