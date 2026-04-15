import { RepairRequest } from "@/types/request";

const requests: RepairRequest[] = [
  {
    id: "1",
    name: "Aman",
    room: "B-12",
    issue: "Fan is not working properly.",
    priority: "High",
    status: "Pending",
    createdAt: new Date().toISOString()
  },
  {
    id: "2",
    name: "Riya",
    room: "C-07",
    issue: "Tube light needs replacement.",
    priority: "Medium",
    status: "Resolved",
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString()
  }
];

export function getRequests() {
  return requests.sort(
    (first, second) =>
      new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()
  );
}

export function addRequest(
  request: Omit<RepairRequest, "id" | "status" | "createdAt">
) {
  const newRequest: RepairRequest = {
    ...request,
    id: crypto.randomUUID(),
    status: "Pending",
    createdAt: new Date().toISOString()
  };

  requests.unshift(newRequest);
  return newRequest;
}

export function updateRequestStatus(id: string, status: RepairRequest["status"]) {
  const request = requests.find((item) => item.id === id);

  if (!request) {
    return null;
  }

  request.status = status;
  return request;
}
