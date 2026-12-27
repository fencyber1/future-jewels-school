import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";

import { SITE_URL } from "@/lib/seo";
import { routeTree } from "./routeTree.gen";

const getRuntimeOrigin = createIsomorphicFn()
  .server(() => {
    try {
      return new URL(getRequestUrl()).origin;
    } catch {
      return SITE_URL;
    }
  })
  .client(() => window.location.origin);

export const getRouter = () => {
  const queryClient = new QueryClient();
  const origin = getRuntimeOrigin();

  const router = createRouter({
    routeTree,
    context: { queryClient, origin },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
