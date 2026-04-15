import { NextResponse } from "next/server";
import { updateRequestStatus } from "@/lib/store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await request.json();
  const status = String(body.status ?? "").trim();

  if (!["Pending", "Resolved"].includes(status)) {
    return NextResponse.json({ message: "Invalid status." }, { status: 400 });
  }

  const updatedRequest = updateRequestStatus(id, status as "Pending" | "Resolved");

  if (!updatedRequest) {
    return NextResponse.json({ message: "Request not found." }, { status: 404 });
  }

  return NextResponse.json(updatedRequest);
}
