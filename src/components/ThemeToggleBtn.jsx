import assets from '../assets/assets'

function ThemeToggleBtn({ theme, setTheme }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="group size-9 rounded-full border border-[#0b0b0b]/15 dark:border-[#eceae3]/20 flex items-center justify-center hover:bg-[#0b0b0b]/5 dark:hover:bg-[#eceae3]/10 transition-colors cursor-pointer"
    >
      <img
        src={isDark ? assets.sun_icon : assets.moon_icon}
        alt=""
        className="size-4.5 transition-transform duration-300 group-hover:rotate-12 group-active:scale-90"
      />
    </button>
  )
}

export default ThemeToggleBtn
