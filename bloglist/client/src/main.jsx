import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter as Router } from "react-router-dom";
import { NotifyContextProvider } from "./components/NotifyContext";
import { LoginContextProvider } from "./components/LoginContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <Router>
    <QueryClientProvider client={queryClient}>
      <NotifyContextProvider>
        <LoginContextProvider>
          <App />
        </LoginContextProvider>
      </NotifyContextProvider>
    </QueryClientProvider>
  </Router>,
);
