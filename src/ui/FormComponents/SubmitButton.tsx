function SubmitButton() {
  return (
    <button
      className="text-body w-full rounded-[8px] bg-green-600 px-500 py-200 font-bold text-white transition-all duration-300 hover:cursor-pointer hover:bg-green-900 focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:outline-none active:bg-green-900"
      type="submit"
    >
      Submit
    </button>
  );
}

export default SubmitButton;
