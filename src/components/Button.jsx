function Button({
  text,
  onClick,
  type = "primary",
  disabled = false
}) {
  const styles = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    success: "bg-green-600 hover:bg-green-700 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    secondary: "bg-gray-600 hover:bg-gray-700 text-white"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full p-2 rounded-xl font-medium transition duration-200 ${
        styles[type]
      } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {text}
    </button>
  );
}

export default Button;