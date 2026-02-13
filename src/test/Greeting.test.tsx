import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Greeting from "../components/Greeting";
import "@testing-library/jest-dom/vitest";

describe("Greeting tests", () => {
  test("properly displays default greeting in h1", () => {
    const { unmount } = render(<Greeting name={undefined} />);

    const greeting = screen.getByTestId("greeting");
    expect(greeting).toBeInTheDocument();

    unmount();
  });

  test("properly displays greeting with name in h1", () => {
    const customName = "Jeff";
    const { unmount } = render(<Greeting name={customName} />);

    const greeting = screen.getByTestId("greeting");
    expect(greeting).toBeInTheDocument();

    unmount();
  });
});
