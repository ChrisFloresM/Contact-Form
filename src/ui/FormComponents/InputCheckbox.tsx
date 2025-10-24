import LabelText from "./LabelText.tsx";
import { FaCheck } from "react-icons/fa6";
import type { FormBodyProps } from "../../Layout/FormBody.tsx";

function InputCheckbox({ register, errors, isConsentChecked }: FormBodyProps) {
  const errorPresent = errors.consent?.type === "required";
  return (
    <div className="grid space-y-100">
      <label
        htmlFor="check-consent"
        className="flex items-center gap-100 hover:cursor-pointer"
      >
        <input
          type="checkbox"
          id="check-consent"
          {...register("consent", { required: true })}
          required
          className="peer sr-only"
        />
        <span className="border-grey-500 flex h-[24px] w-[24px] items-center justify-center border-2 text-white transition-all duration-100 peer-checked:border-green-600 peer-checked:bg-green-600 peer-focus:ring-2 peer-focus:ring-green-600 peer-focus:ring-offset-2 peer-focus:outline-none">
          {isConsentChecked() && <FaCheck />}
        </span>
        <LabelText text="I consent to being contacted by the team" />
      </label>
      {errorPresent && (
        <p role="alert" className="text-red-error">
          To submit this form, please consent being contacted
        </p>
      )}
    </div>
  );
}

export default InputCheckbox;
