import type { PropsWithChildren } from "react";
import LabelText from "../ui/FormComponents/LabelText.tsx";

interface FieldGroupProps {
  legend: string;
  srOnly?: boolean;
}
function FieldGroup({
  legend,
  srOnly = true,
  children,
}: PropsWithChildren<FieldGroupProps>) {
  return (
    <fieldset className="space-y-200">
      <legend className={`${srOnly ? "sr-only" : ""}`}>
        {!srOnly ? <LabelText text={legend} /> : legend}
      </legend>
      <div className="flex flex-col gap-300 sm:flex-row sm:gap-200">
        {children}
      </div>
    </fieldset>
  );
}

export default FieldGroup;
