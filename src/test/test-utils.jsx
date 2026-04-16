import { render } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import AppProvider from "../context/AppContext";

/* GLOBAL TEST WRAPPER */
export function renderWithProviders(ui) {
  return render(
    <AppProvider>
      <BrowserRouter>{ui}</BrowserRouter>
    </AppProvider>
  );
}