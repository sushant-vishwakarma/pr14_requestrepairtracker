import { NextResponse } from "next/server";
import { addRequest, getRequests } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getRequests());
}

export async function POST(request: Request) {
  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const room = String(body.room ?? "").trim();
  const issue = String(body.issue ?? "").trim();
  const priority = String(body.priority ?? "").trim();

  if (!name || !room || !issue || !["Low", "Medium", "High"].includes(priority)) {
    return NextResponse.json(
      { message: "Please fill all fields correctly." },
      { status: 400 }
    );
  }

  const newRequest = addRequest({
    name,
    room,
    issue,
    priority: priority as "Low" | "Medium" | "High"
  });

  return NextResponse.json(newRequest, { status: 201 });
}
