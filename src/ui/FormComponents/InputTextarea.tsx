import LabelText from "./LabelText.tsx";
import type { IRHFProps } from "../../Layout/FormBody.tsx";

function InputTextarea({ register, errors }: IRHFProps) {
  const errorPresent = errors.message?.type === "required";
  return (
    <div className="flex flex-col gap-200">
      <label htmlFor="message">
        <LabelText text="Message" />
      </label>
      <textarea
        id="message"
        rows={5}
        {...register("message", { required: true })}
        required
        className={`${errorPresent ? "border-red-error" : "border-grey-500"} text-body leading-body tracking-body resize-none rounded-[8px] border-1 px-300 py-150 transition-all duration-100 focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:outline-none`}
      ></textarea>
      {errorPresent && (
        <p role="alert" className="text-red-error">
          This field is required
        </p>
      )}
    </div>
  );
}

export default InputTextarea;
