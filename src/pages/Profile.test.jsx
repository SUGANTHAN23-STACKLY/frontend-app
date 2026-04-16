import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Profile from "./Profile";
import { BrowserRouter, MemoryRouter, Route, Routes } from "react-router-dom";

function renderWithRoute() {
  return render(
    <MemoryRouter initialEntries={["/profile/1"]}>
      <Routes>
        <Route path="/profile/:id" element={<Profile />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Profile Page", () => {
  it("renders profile id", () => {
    renderWithRoute();

    expect(
      screen.getByText(/profile id/i)
    ).toBeInTheDocument();
  });
});