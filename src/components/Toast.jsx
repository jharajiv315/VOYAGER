function Toast({ message, onClose }) {
  if (!message) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-[#0b0b0b]/12 dark:border-[#eceae3]/15 bg-[#f4f4f1] dark:bg-[#0b0d18] px-4 py-3 text-sm font-medium text-[#0b0b0b] dark:text-[#eceae3] shadow-xl backdrop-blur-md transition-all"
    >
      <span className="inline-block size-2 rounded-full bg-[#1d3ee6] dark:bg-[#4a6cff]" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="ml-2 text-xs text-[#0b0b0b]/60 hover:text-[#0b0b0b] dark:text-[#eceae3]/60 dark:hover:text-[#eceae3] cursor-pointer"
      >
        ✕
      </button>
    </div>
  )
}

export default Toast
