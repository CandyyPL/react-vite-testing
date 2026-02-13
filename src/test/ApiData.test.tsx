import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ApiData from "../components/ApiData";
import ErrorBoundary from "../components/ErrorBoundary";
import { Suspense } from "react";

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

describe("ApiData tests", () => {
  test("properly fetches the data and displays it", async () => {
    const queryClient = createTestQueryClient();

    const { unmount } = render(
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary fallback={<p>Error</p>}>
          <Suspense fallback={<p>Loading...</p>}>
            <ApiData />
          </Suspense>
        </ErrorBoundary>
      </QueryClientProvider>,
    );

    const userName = await screen.findByTestId("user-name");
    const userEmail = await screen.findByTestId("user-email");

    expect(userName).toBeInTheDocument();
    expect(userEmail).toBeInTheDocument();

    unmount();
  });
});
