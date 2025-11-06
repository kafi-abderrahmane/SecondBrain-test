import { User } from "@/types";
import { NextRequest, NextResponse } from "next/server";

const API_URL = "https://randomuser.me/api/?results=100&seed=bc6d30dbf7939246";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);

  const page = parseInt(url.searchParams.get("page") || "1", 10);
  const page_size = parseInt(url.searchParams.get("page_size") || "10", 10);
  const q = url.searchParams.get("q")?.toLowerCase() || "";

  const res = await fetch(API_URL);
  const data = await res.json();
  let users = data.results;

  if (q) {
    users = users.filter(
      (u: User) =>
        u.name.first.toLowerCase().includes(q) ||
        u.name.last.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
    );
  }

  // Pagination
  const start = (page - 1) * page_size;
  const end = start + page_size;
  const paginatedUsers = users.slice(start, end);

  return NextResponse.json({
    page,
    page_size,
    total: users.length,
    results: paginatedUsers,
  });
}
