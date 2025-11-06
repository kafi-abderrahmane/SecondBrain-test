"use client";
import React from "react";

import DataTable from "./Table";
import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "@/services/users";
import { useSearchParams } from "next/navigation";

export default function HomeContent() {
  const searchParams = useSearchParams();
  const paramsObject = Object.fromEntries(searchParams.entries()) || {};

  const { data, isLoading, error } = useQuery({
    queryKey: ["users", paramsObject],
    queryFn: () => fetchUsers(paramsObject),
    placeholderData: (previousData) => previousData,
  });
  if (error)
    return (
      <div className="flex h-screen flex-col items-center justify-center w-full p-4">
        <p className=" text-red-500">Error loading users</p>
      </div>
    );
  return (
    <div className="flex min-h-screen flex-col items-center gap-4 w-full p-4">
      <DataTable data={data} loading={isLoading} />
    </div>
  );
}
