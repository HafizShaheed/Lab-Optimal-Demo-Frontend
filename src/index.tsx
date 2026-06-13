import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { Provider } from "react-redux";
import store from "./assets/Store/store"; // redux store

import { CartProvider } from "./assets/context/Cart";
import { NotificationProvider } from "./assets/context/Notification";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  // <React.StrictMode>
  <NotificationProvider>
    <CartProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </CartProvider>
  </NotificationProvider>

  // </React.StrictMode>
);
