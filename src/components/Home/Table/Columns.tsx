import { ColumnDef } from "@tanstack/react-table";
import { ChevronDown, ChevronUp } from "lucide-react";
import { User } from "@/types";
import Image from "next/image";

export const columns: ColumnDef<User>[] = [
  {
    id: "user",
    header: "User",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="flex items-center gap-2">
          <Image
            src={user.picture.thumbnail}
            alt={`${user.name.first} ${user.name.last}`}
            width={32}
            height={32}
            className="rounded-full"
            loading="lazy" // lazy loading explicite
          />
          <span className="whitespace-nowrap">{`${user.name.first} ${user.name.last}`}</span>
        </div>
      );
    },
  },

  {
    accessorKey: "email",
    header: ({ column }) => (
      <button
        type="button"
        className="px-0 text-sm flex items-center gap-1"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Email
        {column.getIsSorted() === "asc" ? <ChevronDown /> : <ChevronUp />}
      </button>
    ),
    cell: ({ row }) => (
      <div className="font-bold lowercase">{row.getValue("email")}</div>
    ),
  },
  {
    accessorKey: "location.country",
    header: ({ column }) => (
      <button
        type="button"
        className="px-0 text-sm flex items-center gap-1"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Country
        {column.getIsSorted() === "asc" ? <ChevronDown /> : <ChevronUp />}
      </button>
    ),
    cell: ({ row }) => {
      const country = row.original.location.country;
      const code = row.original.nat; // code ISO du pays, ex: MX

      return (
        <div className="flex items-center gap-2 font-medium">
          <img
            loading="lazy"
            width={20}
            src={`https://flagcdn.com/w20/${code.toLowerCase()}.png`}
            srcSet={`https://flagcdn.com/w40/${code.toLowerCase()}.png 2x`}
            alt={country}
          />
          <span>{country}</span>
        </div>
      );
    },
  },

  {
    accessorKey: "registered.date",
    header: ({ column }) => (
      <button
        type="button"
        className="px-0 text-sm flex items-center gap-1"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Registered at
        {column.getIsSorted() === "asc" ? <ChevronDown /> : <ChevronUp />}
      </button>
    ),
    cell: ({ row }) => {
      const dateStr = row.original.registered.date;
      const date = new Date(dateStr);
      return (
        <div className="font-bold capitalize whitespace-nowrap">
          {date
            .toLocaleString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
            .replace(",", " •")}
        </div>
      );
    },
  },
];
