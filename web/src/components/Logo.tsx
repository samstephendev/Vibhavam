// The logo artwork is black and red on transparent, so it sits on a white pill in dark mode.
export default function Logo({ className = 'h-9 w-auto sm:h-10' }: { className?: string }) {
  return (
    <img
      src="/images/vaibhavam-logo.png"
      alt="Vaibhavam event architects"
      className={`dark:rounded-lg dark:bg-white dark:px-2 dark:py-1 ${className}`}
    />
  );
}
