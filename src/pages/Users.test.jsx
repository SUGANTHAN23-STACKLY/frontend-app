import { render, screen } from "@testing-library/react";
import Users from "./Users";

test("renders users page", () => {
  render(<Users />);

  expect(screen.getByText("Users")).toBeInTheDocument();
});