import { describe, expect, test } from "vitest";
import Counter from "../components/Counter";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";

describe("Counter tests", () => {
  test("properly displays initial value", () => {
    const initialValue = 0;
    const { unmount } = render(<Counter initialValue={initialValue} />);

    const counterText = screen.getByText(`The counter is ${initialValue}`);
    expect(counterText).toBeInTheDocument();

    unmount();
  });

  test("properly increases counter", async () => {
    const initialValue = 0;
    const { unmount } = render(<Counter initialValue={initialValue} />);

    const button = screen.getByText("Increase!");
    await userEvent.click(button);

    const counterText = screen.getByText(`The counter is ${initialValue + 1}`);
    expect(counterText).toBeInTheDocument();

    unmount();
  });
});
