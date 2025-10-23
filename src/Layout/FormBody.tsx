import InputField from "../ui/FormComponents/InputField.tsx";
import InputTextarea from "../ui/FormComponents/InputTextarea.tsx";
import InputCheckbox from "../ui/FormComponents/InputCheckbox.tsx";
import SubmitButton from "../ui/FormComponents/SubmitButton.tsx";
import NameFields from "./NameFields.tsx";
import QueryTypeFields from "./QueryTypeFields.tsx";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { IFormInputs } from "../App.tsx";

export interface IRHFProps {
  register: UseFormRegister<IFormInputs>;
  errors: FieldErrors<IFormInputs>;
}

export interface FormBodyProps extends IRHFProps {
  isConsentChecked: () => boolean;
}

function FormBody({ register, errors, isConsentChecked }: FormBodyProps) {
  return (
    <section className="space-y-500">
      <div className="space-y-300">
        <NameFields register={register} errors={errors} />
        <InputField
          labelName="Email"
          id="email"
          type="email"
          name="email"
          register={register}
          errors={errors}
        />
        <QueryTypeFields register={register} errors={errors} />
        <InputTextarea register={register} errors={errors} />
      </div>
      <InputCheckbox
        register={register}
        errors={errors}
        isConsentChecked={isConsentChecked}
      />
      <SubmitButton />
    </section>
  );
}

export default FormBody;
