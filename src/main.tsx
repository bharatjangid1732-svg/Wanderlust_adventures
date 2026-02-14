import "leaflet/dist/leaflet.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

import { AuthProvider } from "./context/AuthContext";

const stripePromise = loadStripe("pk_test_51SzAnhJaT1YiN6mwbvt8Y5d4z5GAJyE4zc9qF9ex6kD9HdUTqhLOa7ajhDTlf9JpXSMCUmNJ9TmU4oKf4F3BddzH00WsO4tonO");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <Elements stripe={stripePromise}>
        <App />
      </Elements>
    </AuthProvider>
  </React.StrictMode>
);
