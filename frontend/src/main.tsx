import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@/router/router";
import "@/styles/global.css";
import { Toaster } from "@/components/ui/sonner";

// biome-ignore lint/style/noNonNullAssertion: The root element is guaranteed to exist in the HTML
const root = createRoot(document.getElementById("root")!);
const queryClient = new QueryClient()

root.render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <Toaster />
    </QueryClientProvider>
  </StrictMode>
);
