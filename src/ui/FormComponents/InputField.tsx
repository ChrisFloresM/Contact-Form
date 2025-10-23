import LabelText from "./LabelText.tsx";

interface InputFieldProps {
  type: string;
  labelName: string;
  id: string;
}

function InputField({ type, labelName, id }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-100">
      <label htmlFor={id}>
        <LabelText text={labelName} />
      </label>
      <input
        className="border-grey-500 text-body leading-body tracking-body rounded-[8px] border-1 px-300 py-150 transition-all duration-100 focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:outline-none"
        type={type}
        id={id}
        required
      />
    </div>
  );
}

export default InputField;
