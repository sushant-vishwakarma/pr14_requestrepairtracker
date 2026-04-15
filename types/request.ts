export type RequestStatus = "Pending" | "Resolved";

export type RepairRequest = {
  id: string;
  name: string;
  room: string;
  issue: string;
  priority: "Low" | "Medium" | "High";
  status: RequestStatus;
  createdAt: string;
};
