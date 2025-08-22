export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={
        "px-4 py-2 rounded-2xl shadow bg-blue-600 text-white hover:opacity-90 disabled:opacity-50 " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}