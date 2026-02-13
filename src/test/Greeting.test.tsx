import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Greeting from "../components/Greeting";

describe("Greeting", () => {
  test("properly displays default greeting in h1", () => {
    render(<Greeting name={undefined} />);

    const greeting = screen.getByTestId("greeting");
    expect(greeting).toHaveTextContent("Hello, World!");
  });

  test("properly displays greeting with name in h1", () => {
    const customName = "Jeff";
    render(<Greeting name={customName} />);

    const greeting = screen.getByTestId("greeting");
    expect(greeting).toHaveTextContent("Hello, Jeff!");
  });
});
