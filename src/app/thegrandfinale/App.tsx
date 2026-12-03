import { Home } from "./pages/Home";
import { ModalProvider } from "./context/ModalContext";
import { RegistrationProvider } from "./context/RegistrationContext";
import { ToastProvider } from "./context/ToastContext";
import { Form } from "./Components/form/Index";

function App() {
  return (
    <ToastProvider>
      <RegistrationProvider>
        <ModalProvider>
          <div className={`min-h-screen bg-[#F3F4F6] w-full`}>
            <Home />
            <Form />
          </div>
        </ModalProvider>
      </RegistrationProvider>
    </ToastProvider>
  );
}

export default App;
