export function BackButton({ onBack }) {
  return (
    <button
      onClick={onBack}
      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold 
                 transition-colors"
    >
      ← Back
    </button>
  );
}
