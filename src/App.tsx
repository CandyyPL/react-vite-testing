import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import ErrorBoundary from "./components/ErrorBoundary";
import ApiData from "./components/ApiData";

function App() {
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <Greeting name={undefined} />
      <div className="card">
        <Counter initialValue={0} />
      </div>
      <div className="card">
        <ErrorBoundary
          fallback={(error) => (
            <p data-testid="error">Error: {error.message}</p>
          )}
        >
          <ApiData />
        </ErrorBoundary>
      </div>
    </>
  );
}

export default App;
