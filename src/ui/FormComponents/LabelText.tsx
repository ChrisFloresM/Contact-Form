interface LabelTextProps {
  text: string;
  isRequired?: boolean;
}

function LabelText({ text, isRequired = true }: LabelTextProps) {
  return (
    <div>
      <span className="text-grey-900 text-body-sm leading-body tracking-body">
        {text}
      </span>
      {isRequired && <span className="ml-100 text-green-600">*</span>}
    </div>
  );
}

export default LabelText;
