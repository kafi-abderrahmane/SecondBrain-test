import { Skeleton } from "@mui/material";
import { flexRender, Row, Table as TableType } from "@tanstack/react-table";

export interface AppTableProps<TData> {
  table: TableType<TData>;
  loading?: boolean;
  onClickRow?: (row: Row<TData>) => void;
  disabledRow?: (row?: Row<TData>) => boolean;
  rowClassName?: (row?: Row<TData>) => string | undefined;
  emptyMsg?: string;
}

const AppTable = <TData,>({
  table,
  onClickRow,
  rowClassName = () => "",
  disabledRow = () => false,
  loading = false,
  emptyMsg = "No results.",
}: AppTableProps<TData>) => {
  return (
    <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg overflow-hidden">
      <thead className="bg-gray-100 sticky top-0">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header, index) => (
              <th
                key={header.id + index}
                style={{ width: header.column.columnDef.size ?? "auto" }}
                className="px-4 py-2 text-left text-sm font-semibold text-gray-700 first:pl-4 last:pr-4 first:sm:pl-8 last:sm:pr-8">
                {!header.isPlaceholder &&
                  flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
              </th>
            ))}
          </tr>
        ))}
      </thead>

      {loading ? (
        <LoadingState
          numberColumns={
            table.getAllColumns().filter((c) => c.getIsVisible()).length
          }
          size={table.getState().pagination.pageSize || 10}
        />
      ) : (
        <tbody className="bg-white divide-y divide-gray-200">
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className={`hover:bg-gray-50 ${
                  onClickRow && !disabledRow?.(row) ? "cursor-pointer" : ""
                } ${rowClassName?.(row)}`}
                data-state={row.getIsSelected() ? "selected" : undefined}
                onClick={() => !disabledRow?.(row) && onClickRow?.(row)}>
                {row.getVisibleCells().map((cell, index) => (
                  <td
                    key={cell.id + index}
                    style={{ width: cell.column.columnDef.size ?? "auto" }}
                    className="px-4 py-2 text-sm text-gray-600 first:pl-4 last:pr-4 first:sm:pl-8 last:sm:pr-8">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={table.getAllColumns().length}
                className="h-24 text-center text-gray-500">
                {emptyMsg}
              </td>
            </tr>
          )}
        </tbody>
      )}
    </table>
  );
};
export default AppTable;

const LoadingState = ({
  numberColumns = 10,
  size = 10,
}: {
  numberColumns?: number;
  size?: number;
}) => (
  <>
    <tbody>
      {[...Array(size)].map((_, i) => (
        <tr key={i} className="border-none">
          {[...Array(numberColumns)].map((_, index) => (
            <td
              className="py-3.5 first:pl-4 last:pr-4 first:sm:pl-8 last:sm:pr-8"
              key={index}>
              <Skeleton
                variant="text"
                width="90%"
                height={20}
                sx={{ bgcolor: "rgba(0,0,0,0.1)" }}
              />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </>
);
