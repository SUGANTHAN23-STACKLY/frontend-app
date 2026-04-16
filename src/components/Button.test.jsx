import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import Button from "./Button";

describe("Button Component", () => {

  it("renders button text", () => {
    render(<Button text="Login" />);
    expect(screen.getByText("Login")).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const mockFn = vi.fn();

    render(<Button text="Click Me" onClick={mockFn} />);

    await user.click(screen.getByText("Click Me"));

    expect(mockFn).toHaveBeenCalledTimes(1);
  });

});