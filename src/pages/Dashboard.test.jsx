import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import Dashboard from "./Dashboard";
import { renderWithProviders } from "../test/test-utils";

describe("Dashboard Page", () => {
  it("renders dashboard heading", () => {
    renderWithProviders(<Dashboard />);

    expect(
      screen.getByText(/admin panel/i)
    ).toBeInTheDocument();
  });

  it("renders stats cards", () => {
    renderWithProviders(<Dashboard />);

    expect(screen.getByText("Total Users")).toBeInTheDocument();
    expect(screen.getByText("Revenue")).toBeInTheDocument();
    expect(screen.getByText("Orders")).toBeInTheDocument();
  });

  it("renders sidebar menu", () => {
    renderWithProviders(<Dashboard />);

    expect(screen.getByText("Users")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });
});