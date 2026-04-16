function Input({
  type = "text",
  placeholder = "",
  value,
  onChange,
  name,
  disabled = false
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className="w-full border border-gray-300 p-2 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}

export default Input;