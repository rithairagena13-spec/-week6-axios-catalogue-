
function LoadingSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden animate-pulse">
      <div className="h-52 bg-slate-200" />

      <div className="p-5 space-y-4">
        <div className="h-3 w-20 bg-slate-200 rounded" />
        <div className="h-5 w-full bg-slate-200 rounded" />
        <div className="h-5 w-2/3 bg-slate-200 rounded" />

        <div className="flex justify-between pt-3">
          <div className="h-6 w-20 bg-slate-200 rounded" />
          <div className="h-5 w-12 bg-slate-200 rounded" />
        </div>
      </div>
    </div>
  )
}

export default LoadingSkeleton
