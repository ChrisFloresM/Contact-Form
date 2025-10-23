import LabelText from "./LabelText.tsx";
import { FaCheck } from "react-icons/fa6";

function InputCheckbox() {
  return (
    <label
      htmlFor="check-consent"
      className="flex items-center gap-100 hover:cursor-pointer"
    >
      <input type="checkbox" id="check-consent" className="peer sr-only" />
      <span className="border-grey-500 flex h-[24px] w-[24px] items-center justify-center border-2 text-white transition-all duration-100 peer-checked:border-green-600 peer-checked:bg-green-600 peer-focus:ring-2 peer-focus:ring-green-600 peer-focus:ring-offset-2 peer-focus:outline-none">
        {/* Todo: Display this only when it's checked */}
        <FaCheck />
      </span>
      <LabelText text="I consent to being contacted by the team" />
    </label>
  );
}

export default InputCheckbox;
