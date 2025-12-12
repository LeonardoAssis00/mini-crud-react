export default function HeadButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-white font-bold rounded-4xl bg-slate-400 p-3 hover:bg-slate-500"
    >
      <span>{label}</span>
    </button>
  );
}
