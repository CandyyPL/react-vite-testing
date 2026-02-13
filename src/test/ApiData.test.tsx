import { describe, expect, test, vi, type Mock } from "vitest";
import { render, screen } from "@testing-library/react";
import { useFetchUser } from "../hooks/useFetchUser";
import ApiData from "../components/ApiData";
import ErrorBoundary from "../components/ErrorBoundary";

vi.mock("../hooks/useFetchUser", () => ({
  useFetchUser: vi.fn(),
}));

describe("ApiData", () => {
  test("displays loading text", () => {
    (useFetchUser as Mock).mockReturnValue({
      isPending: true,
    });

    render(<ApiData />);

    const loader = screen.getByTestId("loader");
    expect(loader).toBeTruthy();
  });

  test("displays error text", () => {
    (useFetchUser as Mock).mockReturnValue({
      error: { message: "Hell no!" },
    });

    render(
      <ErrorBoundary
        fallback={(error) => <p data-testid="error">Error: {error.message}</p>}
      >
        <ApiData />
      </ErrorBoundary>,
    );

    const error = screen.getByTestId("error");
    expect(error).toHaveTextContent("Error: Hell no!");
  });

  test("properly fetches and displays the data", () => {
    (useFetchUser as Mock).mockReturnValue({
      data: {
        name: "Jeff Armstrong",
        email: "jeff.arm@nasa.gov",
      },
    });

    render(<ApiData />);

    const name = screen.getByTestId("user-name");
    const email = screen.getByTestId("user-email");

    expect(name).toHaveTextContent("Jeff Armstrong");
    expect(email).toHaveTextContent("jeff.arm@nasa.gov");
  });
});
