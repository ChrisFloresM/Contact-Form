import FieldGroup from "./FieldGroup.tsx";
import InputRadio from "../ui/FormComponents/InputRadio.tsx";

function QueryTypeFields() {
  return (
    <FieldGroup legend="Query type" srOnly={false}>
      <InputRadio
        id="generalEnquiry"
        labelName="General Enquiry"
        name="queryType"
      />
      <InputRadio
        id="supportRequest"
        labelName="Support Request"
        name="queryType"
      />
    </FieldGroup>
  );
}

export default QueryTypeFields;
