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
        className="border-grey-500 text-body leading-body tracking-body rounded-[8px] border-1 px-300 py-150"
        type={type}
        id={id}
        required
      />
    </div>
  );
}

export default InputField;
