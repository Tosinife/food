export default function BackButton({ onBack }) {
  return (
    <button
      onClick={onBack}
      className="flex items-center gap-1 text-orange-600 hover:text-orange-800 font-medium mb-4"
    >
      ←
    </button>
  );
}
