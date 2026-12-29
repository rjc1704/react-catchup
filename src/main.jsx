import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { FavoriteProvider } from "./context/FavoriteContext.jsx";
import "./index.css";

// TODO 1. BrowserRouter로 앱 전체를 감싸 주세요.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FavoriteProvider>
      <App />
    </FavoriteProvider>
  </StrictMode>
);
