import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { UserProvider } from "./context/UserProvider.tsx";
import { Provider } from "react-redux";
import { store } from "./app/store.ts";
import { ToastProvider } from "./context/ToastContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <UserProvider>
         <ToastProvider>
        <App />
        </ToastProvider>
      </UserProvider>
    </Provider>
  </StrictMode>,
);
