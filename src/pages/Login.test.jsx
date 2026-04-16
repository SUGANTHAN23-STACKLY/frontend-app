import { screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Login from "./Login";
import { renderWithProviders } from "../test/test-utils";

describe("Login Page", () => {
  it("renders login heading", () => {
    renderWithProviders(<Login />);

    // FIX: target only H1
    const heading = screen.getByRole("heading", {
      name: /login/i
    });

    expect(heading).toBeInTheDocument();
  });
});