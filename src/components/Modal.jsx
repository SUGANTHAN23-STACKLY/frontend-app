function Modal({
  title,
  message,
  closeModal
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">

      <div className="bg-white p-6 rounded-xl w-96 shadow-lg">

        <h2 className="text-xl font-bold mb-3">
          {title}
        </h2>

        <p className="mb-4">{message}</p>

        <button
          onClick={closeModal}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Close
        </button>

      </div>
    </div>
  );
}

export default Modal;