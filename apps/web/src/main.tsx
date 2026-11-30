import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { UserProvider } from "./context/UserProvider.tsx";
import { Provider } from "react-redux";
import { store } from "./app/store.ts";
import { ToastProvider } from "./context/ToastContext.tsx";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
      <UserProvider>
         <ToastProvider>
         <AppRoutes />
        </ToastProvider>
      </UserProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
