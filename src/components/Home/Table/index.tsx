"use client";
import * as React from "react";

import {
  ColumnFiltersState,
  SortingState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { columns } from "./Columns";

import { RandomUserApiResponse } from "@/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import AppTable from "@/components/AppTable";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  TextField,
} from "@mui/material";

const DataTable = ({
  data,
  loading = false,
}: {
  data: RandomUserApiResponse | undefined;

  loading?: boolean;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  // get Params
  const paramsObject = Object.fromEntries(searchParams.entries()) || {};
  const debounceTimeout = React.useRef<NodeJS.Timeout | null>(null);

  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );

  const [rowSelection, setRowSelection] = React.useState({});

  const pageCount = React.useMemo(() => {
    return data ? Math.ceil(data.total / data.page_size) : 0;
  }, [data]);

  const table = useReactTable({
    data: data?.results || [],
    columns: columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      rowSelection,
      pagination: {
        pageIndex: (data?.page || 1) - 1,
        pageSize: data?.page_size || 10,
      },
    },
    pageCount: pageCount,
    manualPagination: true,
  });

  const updatePagination = React.useCallback(
    (page: number, page_size?: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", String(page));
      if (page_size) params.set("page_size", String(page_size));
      router.push(pathname + "?" + params.toString());
    },
    [searchParams, router, pathname]
  );

  const handleSearch = React.useCallback(
    (q: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (q.trim() === "") {
        params.delete("q");
      } else {
        params.set("q", q);
      }
      router.push(pathname + "?" + params.toString());
    },
    [searchParams, router, pathname]
  );

  return (
    <div className="w-full rounded-xl">
      <h2 className="text-xl font-semibold mb-4">
        Users Table {data?.total ? `(${data?.total})` : ""}
      </h2>

      {/* Search field */}
      <div className="mb-4 w-full flex justify-end">
        <TextField
          size="small"
          variant="outlined"
          placeholder="Type the user name or email..."
          label="Search"
          defaultValue={paramsObject.q || ""}
          onChange={(e) => {
            if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
            debounceTimeout.current = setTimeout(() => {
              handleSearch(e.target.value);
            }, 500);
          }}
          style={{ width: 300 }}
        />
      </div>

      <div className="h-[532px] overflow-auto">
        <div className="min-w-[700px]">
          <AppTable
            table={table}
            loading={loading}
            emptyMsg="No users found."
          />
        </div>
      </div>
      <div className="w-full flex flex-col sm:flex-row items-start sm:items-end justify-end mt-4 gap-2.5">
        <FormControl variant="outlined" size="small" style={{ minWidth: 120 }}>
          <InputLabel id="page-size-label">Rows per page</InputLabel>
          <Select
            labelId="page-size-label"
            value={Number(paramsObject.page_size) || 10}
            label="Rows per page"
            onChange={(e) => updatePagination(1, Number(e.target.value))}>
            {[10, 20, 50].map((size) => (
              <MenuItem key={size} value={size}>
                {size}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <div className=" flex items-center justify-center max-sm:w-full">
          <Pagination
            count={pageCount}
            page={Number(paramsObject.page) || 1}
            onChange={(_, value) => updatePagination(value)}
            shape="rounded"
            showFirstButton
            showLastButton
          />
        </div>
      </div>
    </div>
  );
};
export default React.memo(DataTable);
