import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import Home from "./Home";
import { renderWithProviders } from "../test/test-utils";

describe("Home Page", () => {
  it("renders welcome text", () => {
    renderWithProviders(<Home />);
    expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
  });

  it("renders navigation buttons", () => {
    renderWithProviders(<Home />);
    expect(screen.getByText("Users")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
  });
});