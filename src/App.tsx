import Header from "./Layout/Header.tsx";
import FormBody from "./Layout/FormBody.tsx";
import { useForm } from "react-hook-form";
import { type Toast, toast, Toaster } from "react-hot-toast";
import CustomToast from "./ui/CustomToast.tsx";

export interface IFormInputs {
  firstName: string;
  lastName: string;
  email: string;
  queryType: string;
  message: string;
  consent: boolean;
}

function App() {
  const {
    register,
    formState: { errors },
    handleSubmit,
    watch,
    reset,
  } = useForm<IFormInputs>();

  function onSubmit() {
    toast.custom((t: Toast) => <CustomToast toast={t} />);
    reset();
  }

  function isConsentChecked(): boolean {
    return watch("consent");
  }

  return (
    <>
      <div>
        <Toaster />
      </div>
      <main className="max-w-[736px] rounded-[16px] bg-white p-300 md:p-500">
        <form
          className="space-y-400"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <Header />
          <FormBody
            register={register}
            errors={errors}
            isConsentChecked={isConsentChecked}
          />
        </form>
      </main>
    </>
  );
}

export default App;
