import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("renders the application entry content", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Frontend foundation" })).toBeInTheDocument();
    expect(screen.getByText("The React application entry point is initialized.")).toBeInTheDocument();
  });
});
