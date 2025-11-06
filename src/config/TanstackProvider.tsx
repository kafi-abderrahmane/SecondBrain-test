"use client";
import React, { ReactNode } from "react";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

interface TanstackProviderProps {
  children: ReactNode;
}
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes before being considered obsolete
      refetchOnWindowFocus: false, // Prevent automatic refresh when switching tabs
      retry: (failureCount, error: any) => {
        if ([404, 403, 401].includes(error?.response?.status)) {
          return false;
        }
        return failureCount < 3;
      },
    },
  },
});
const TanstackProvider: React.FC<TanstackProviderProps> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
  );
};

export default TanstackProvider;
