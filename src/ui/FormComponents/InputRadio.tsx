import type { UseFormRegister } from "react-hook-form";
import type { IFormInputs } from "../../App.tsx";

interface RadioInputPorps {
  id: string;
  labelName: string;
  name:
    | "firstName"
    | "lastName"
    | "email"
    | "queryType"
    | "message"
    | "consent";
  register: UseFormRegister<IFormInputs>;
}

function InputRadio({ id, labelName, name, register }: RadioInputPorps) {
  return (
    <div className="border-grey-500 text-body leading-body tracking-body flex rounded-[8px] border-1 px-300 py-150 has-[input:checked]:bg-green-200">
      <label
        htmlFor={id}
        className="flex items-center gap-100 hover:cursor-pointer"
      >
        <input
          type="radio"
          className="peer sr-only transition-all duration-100"
          id={id}
          value={labelName}
          required
          {...register(name, { required: true })}
        />
        <span className="border-grey-500 relative inline-block h-[24px] w-[24px] rounded-full border-2 peer-checked:border-green-600 peer-focus:ring-2 peer-focus:ring-green-600 peer-focus:ring-offset-2 peer-focus:outline-none after:absolute after:top-1/2 after:left-1/2 after:h-[12px] after:w-[12px] after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-green-600 after:opacity-0 peer-checked:after:opacity-100"></span>
        <span>{labelName}</span>
      </label>
    </div>
  );
}

export default InputRadio;
