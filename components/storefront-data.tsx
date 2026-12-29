import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

export interface Preload {
  queryKey: readonly unknown[];
  load: () => Promise<unknown>;
}

const LIMIT_MS = 5000;

// Runs a storefront read without ever holding the page up or breaking it
export async function tryLoad<T>(load: () => Promise<T>): Promise<T | undefined> {
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race([
      load(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("Timed out")), LIMIT_MS);
      }),
    ]);
  } catch (error) {
    console.error("Storefront data was not ready:", error instanceof Error ? error.message : error);
    return undefined;
  } finally {
    clearTimeout(timer);
  }
}

// Sends data along with the page, so its components render complete instead of fetching after they load.
// Anything that could not be loaded is left out, and the browser asks for it as usual.
export default async function StorefrontData({ preload, children }: { preload: Preload[]; children: React.ReactNode }) {
  const client = new QueryClient();
  await Promise.all(
    preload.map(async ({ queryKey, load }) => {
      const data = await tryLoad(load);
      if (data !== undefined) client.setQueryData(queryKey, data);
    }),
  );
  return <HydrationBoundary state={dehydrate(client)}>{children}</HydrationBoundary>;
}
