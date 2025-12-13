// ========== ConfirmModal.jsx ==========
export function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl border-2 border-blue-200 p-8 w-80">
        <p className="text-gray-900 text-center mb-6 text-lg font-medium">{message}</p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={onCancel}
            className="px-6 py-2 bg-white border-2 border-blue-600 text-blue-600 
                       rounded-lg hover:bg-blue-50 transition-all font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg 
                       hover:bg-blue-700 transition-all font-semibold shadow-md"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
