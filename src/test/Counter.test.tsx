import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Counter from "../components/Counter";
import userEvent from "@testing-library/user-event";

describe("Counter", () => {
  test("properly displays initial value", () => {
    const initialValue = 0;
    render(<Counter initialValue={initialValue} />);

    const counterText = screen.getByTestId("counter-value");
    expect(counterText).toHaveTextContent(`The counter is ${initialValue}`);
  });

  test("properly increases counter", async () => {
    const initialValue = 0;
    render(<Counter initialValue={initialValue} />);

    const button = screen.getByTestId("counter-button");
    await userEvent.click(button);

    const counterText = screen.getByTestId("counter-value");
    expect(counterText).toHaveTextContent(`The counter is ${initialValue + 1}`);
  });
});
