import Header from "./Layout/Header.tsx";
import FormBody from "./Layout/FormBody.tsx";

function App() {
  return (
    <>
      <main className="max-w-[736px] rounded-[16px] bg-white p-300 md:p-500">
        <form className="space-y-400">
          <Header />
          <FormBody />
        </form>
      </main>
    </>
  );
}

export default App;
