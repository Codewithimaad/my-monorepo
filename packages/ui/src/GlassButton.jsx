export default function GlassButton({ children, onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`glass-button ${className}`}
    >
      {children}
    </button>
  );
}
