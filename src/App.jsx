import { ToastContainer } from "react-toastify";

import AuthPage from "./pages/AuthPage";

function App() {
  return (
    <>
      <h1>Marketo App</h1>
      <AuthPage />
      <ToastContainer />
    </>
  );
}

export default App;
