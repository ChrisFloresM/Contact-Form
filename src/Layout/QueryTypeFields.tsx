import FieldGroup from "./FieldGroup.tsx";
import InputRadio from "../ui/FormComponents/InputRadio.tsx";
import type { IRHFProps } from "./FormBody.tsx";

function QueryTypeFields({ register, errors }: IRHFProps) {
  const errorPresent = errors.queryType?.type === "required";

  return (
    <>
      <FieldGroup legend="Query type" srOnly={false}>
        <InputRadio
          id="generalEnquiry"
          labelName="General Enquiry"
          name="queryType"
          register={register}
        />
        <InputRadio
          id="supportRequest"
          labelName="Support Request"
          name="queryType"
          register={register}
        />
        {errorPresent && (
          <p role="alert" className="text-red-error basis-full">
            Plaese, select a query type
          </p>
        )}
      </FieldGroup>
    </>
  );
}

export default QueryTypeFields;
