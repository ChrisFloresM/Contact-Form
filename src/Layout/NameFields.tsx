import FieldGroup from "./FieldGroup.tsx";
import InputField from "../ui/FormComponents/InputField.tsx";
import type { IRHFProps } from "./FormBody.tsx";
function NameFields({ register, errors }: IRHFProps) {
  return (
    <FieldGroup legend="Full name">
      <InputField
        register={register}
        labelName="First Name"
        name="firstName"
        id="firstName"
        type="text"
        errors={errors}
      />
      <InputField
        register={register}
        labelName="Last Name"
        name="lastName"
        id="lastName"
        type="text"
        errors={errors}
      />
    </FieldGroup>
  );
}

export default NameFields;
