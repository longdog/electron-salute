import {
  createRouter,
  createRoute,
  createRootRoute,
  createMemoryHistory,
} from "@tanstack/react-router";
import App from "./App";
import { ListPage } from "./pages/list/ui/ListPage";

const memoryHistory = createMemoryHistory({
  initialEntries: ["/"], // Pass your initial url
});

const rootRoute = createRootRoute({
  component: App,
  notFoundComponent: ListPage,
});

const listRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: ListPage,
});

const routeTree = rootRoute.addChildren([listRoute]);

export const router = createRouter({ routeTree, history: memoryHistory });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
