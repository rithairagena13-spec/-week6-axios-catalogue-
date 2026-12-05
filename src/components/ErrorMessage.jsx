
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4">⚠️</div>

      <h3 className="text-xl font-bold text-slate-800">
        Something went wrong
      </h3>

      <p className="text-slate-500 mt-2 max-w-md">
        {message || 'We could not load the products. Please try again.'}
      </p>

      <button
        onClick={onRetry}
        className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
      >
        Try Again
      </button>
    </div>
  )
}

export default ErrorMessage
