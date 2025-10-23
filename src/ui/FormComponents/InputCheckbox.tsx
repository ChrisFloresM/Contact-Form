import LabelText from "./LabelText.tsx";
import { FaCheck } from "react-icons/fa6";
function InputCheckbox() {
  return (
    <div className="flex items-center gap-100">
      <input type="checkbox" id="check-consent" className="peer sr-only" />
      <span className="border-grey-500 flex h-[24px] w-[24px] items-center justify-center border-2 text-white peer-checked:border-green-600 peer-checked:bg-green-600">
        {/* Todo: Display this only when it's checked */}
        <FaCheck />
      </span>
      <label htmlFor="check-consent">
        <LabelText text="I consent to being contacted by the team" />
      </label>
    </div>
  );
}

export default InputCheckbox;
