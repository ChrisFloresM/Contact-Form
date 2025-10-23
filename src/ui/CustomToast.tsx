import type { Toast } from "react-hot-toast";

function CustomToast({ toast }: { toast: Toast }) {
  return (
    <section
      className={`${
        toast.visible ? "animate-custom-enter" : "animate-custom-leave"
      } bg-grey-900 space-x-100 rounded-[12px] p-300 text-white`}
    >
      <header className="flex items-center gap-100">
        <img
          src="/icons/icon-success-check.svg"
          alt="A picture of a check meaning success"
        />
        <h2 className="text-body leading-body font-bold">Message Sent!</h2>
      </header>
      <p className="text-body-sm leading-body text-green-200">
        Thanks for completing the form. We'll be in touch soon!
      </p>
    </section>
  );
}

export default CustomToast;
