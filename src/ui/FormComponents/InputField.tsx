import LabelText from "./LabelText.tsx";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { IFormInputs } from "../../App.tsx";

interface InputFieldProps {
  type: string;
  labelName: string;
  name:
    | "firstName"
    | "lastName"
    | "email"
    | "queryType"
    | "message"
    | "consent";
  id: string;
  register: UseFormRegister<IFormInputs>;
  errors: FieldErrors<IFormInputs>;
}

function InputField({
  type,
  labelName,
  id,
  name,
  register,
  errors,
}: InputFieldProps) {
  const formOptions =
    type !== "email"
      ? { required: true }
      : {
          required: true,
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "Please enter a valid email address",
          },
        };
  const errorMessage =
    errors[name]?.type === "required"
      ? "This field is required"
      : errors[name]?.message;

  return (
    <div className="flex flex-col gap-100">
      <label htmlFor={id}>
        <LabelText text={labelName} />
      </label>
      <input
        {...register(name, formOptions)}
        className={`${errorMessage ? "border-red-error" : "border-grey-500"} text-body leading-body tracking-body rounded-[8px] border-1 px-300 py-150 transition-all duration-100 focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:outline-none`}
        type={type}
        id={id}
        aria-required="true"
      />
      {errorMessage && (
        <p role="alert" className="text-red-error">
          {errorMessage}
        </p>
      )}
    </div>
  );
}

export default InputField;
