import LabelText from "./LabelText.tsx";

function InputTextarea() {
  return (
    <div className="flex flex-col gap-200">
      <label htmlFor="message">
        <LabelText text="Message" />
      </label>
      <textarea
        id="message"
        rows={5}
        className="border-grey-500 text-body leading-body tracking-body resize-none rounded-[8px] border-1 px-300 py-150 transition-all duration-100 focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:outline-none"
      ></textarea>
    </div>
  );
}

export default InputTextarea;
