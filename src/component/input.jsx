
export default function Input({value}) {
  return (
    <input
      readOnly
      value={value}
      type="text"
      placeholder="Enter Value"
      className="block w-full p-5 border bg-white border-gray-500 rounded-lg box-border mt-3 mb-3 text-2xl"
    />
  );
}