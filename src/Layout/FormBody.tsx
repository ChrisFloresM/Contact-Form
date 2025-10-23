import InputField from "../ui/FormComponents/InputField.tsx";
import InputTextarea from "../ui/FormComponents/InputTextarea.tsx";
import InputCheckbox from "../ui/FormComponents/InputCheckbox.tsx";
import SubmitButton from "../ui/FormComponents/SubmitButton.tsx";
import NameFields from "./NameFields.tsx";
import QueryTypeFields from "./QueryTypeFields.tsx";

function FormBody() {
  return (
    <section className="space-y-500">
      <div className="space-y-300">
        <NameFields />
        <InputField labelName="Email" id="email" type="email" />
        <QueryTypeFields />
        <InputTextarea />
      </div>
      <InputCheckbox />
      <SubmitButton />
    </section>
  );
}

export default FormBody;
