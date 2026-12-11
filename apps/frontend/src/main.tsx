import ReactDOM from "react-dom/client";
import { useState, useEffect } from "react";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { routeTree } from "./routeTree.gen";
import apiClient from "#/api/client";
import type { User } from "@repo/contract";

const queryClient = new QueryClient()

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  scrollRestoration: true,
  context: {
    accessToken: null,
    user: null,
    setAccessToken: () => { },
    setUser: () => { },
  },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("app")!;

const Wrapper = () => {
  const storageKey = "jwtToken";

  const [accessToken, setAccessToken] = useState<string | null>(() =>
    localStorage.getItem(storageKey),
  );

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let active = true;
    if (!accessToken) {
      localStorage.removeItem(storageKey);
      setUser(null);
    } else {
      localStorage.setItem(storageKey, accessToken);

      apiClient.auth
        .me({ accessToken })
        .then((data) => {
          if (active) setUser(data.user);
        })
        .catch((_: unknown) => {
          if (active) setAccessToken(null);
        });
    }
    return () => { active = false; };
  }, [accessToken]);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} context={{ accessToken, user, setAccessToken, setUser }} />
    </QueryClientProvider>
  )
};

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<Wrapper />);
}
