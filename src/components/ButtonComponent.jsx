export default function ButtonComponent({ className, onClick, label }) {
  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  );
}
