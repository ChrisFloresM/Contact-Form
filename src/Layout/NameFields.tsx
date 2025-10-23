import FieldGroup from "./FieldGroup.tsx";
import InputField from "../ui/FormComponents/InputField.tsx";

function NameFields() {
  return (
    <FieldGroup legend="Full name">
      <InputField labelName="First Name" id="firstName" type="text" />
      <InputField labelName="Last Name" id="lastName" type="text" />
    </FieldGroup>
  );
}

export default NameFields;
