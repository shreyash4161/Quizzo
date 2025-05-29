export function Logo({
  className = "",
  size = "default",
}: { className?: string; size?: "default" | "large" | "small" }) {
  const sizes = {
    small: "w-8 h-8",
    default: "w-10 h-10",
    large: "w-16 h-16",
  }

  return (
    <div
      className={`${sizes[size]} relative rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-2/3 h-2/3 text-white transform -rotate-12"
      >
        <path d="M12 6.25278V19.2528" />
        <path d="M12 6.25278C14.0711 6.25278 15.75 5.07201 15.75 3.62639C15.75 2.18077 14.0711 1 12 1C9.92893 1 8.25 2.18077 8.25 3.62639C8.25 5.07201 9.92893 6.25278 12 6.25278Z" />
        <path d="M12 19.2528C14.0711 19.2528 15.75 18.072 15.75 16.6264C15.75 15.1808 14.0711 14 12 14C9.92893 14 8.25 15.1808 8.25 16.6264C8.25 18.072 9.92893 19.2528 12 19.2528Z" />
        <path d="M5.25 10.5C5.25 12.5711 4.06923 14.25 2.62361 14.25C1.17799 14.25 0 12.5711 0 10.5C0 8.42893 1.17799 6.75 2.62361 6.75C4.06923 6.75 5.25 8.42893 5.25 10.5Z" />
        <path d="M24 10.5C24 12.5711 22.8192 14.25 21.3736 14.25C19.928 14.25 18.75 12.5711 18.75 10.5C18.75 8.42893 19.928 6.75 21.3736 6.75C22.8192 6.75 24 8.42893 24 10.5Z" />
      </svg>
    </div>
  )
}

