"use client";

import { FormEvent, useState } from "react";
import { RepairRequest, RequestStatus } from "@/types/request";

type FormState = {
  name: string;
  room: string;
  issue: string;
  priority: "Low" | "Medium" | "High";
};

type RequestTrackerProps = {
  appName: string;
  initialRequests: RepairRequest[];
};

const initialForm: FormState = {
  name: "",
  room: "",
  issue: "",
  priority: "Medium"
};

export default function RequestTracker({
  appName,
  initialRequests
}: RequestTrackerProps) {
  const [requests, setRequests] = useState<RepairRequest[]>(initialRequests);
  const [form, setForm] = useState<FormState>(initialForm);
  const [filter, setFilter] = useState<"All" | RequestStatus>("All");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter((request) => request.status === filter);

  const pendingCount = requests.filter((request) => request.status === "Pending").length;
  const resolvedCount = requests.filter((request) => request.status === "Resolved").length;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not submit the request.");
      }

      setRequests((currentRequests) => [data, ...currentRequests]);
      setForm(initialForm);
      setMessageType("success");
      setMessage("Repair request submitted successfully.");
    } catch (error) {
      setMessageType("error");
      setMessage(
        error instanceof Error ? error.message : "Something went wrong while saving."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleStatus(request: RepairRequest) {
    const nextStatus: RequestStatus =
      request.status === "Pending" ? "Resolved" : "Pending";

    try {
      const response = await fetch(`/api/requests/${request.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status: nextStatus })
      });

      const updatedRequest = await response.json();

      if (!response.ok) {
        throw new Error(updatedRequest.message || "Could not update the request.");
      }

      setRequests((currentRequests) =>
        currentRequests.map((item) =>
          item.id === request.id ? updatedRequest : item
        )
      );
    } catch {
      setMessageType("error");
      setMessage("Status update failed.");
    }
  }

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-card">
          <span className="eyebrow">Mini Full-Stack Project</span>
          <h1>{appName}</h1>
          <p>
            This app solves a real problem for hostels, schools, or apartment
            buildings. Residents can report maintenance issues, and the staff can
            view and update their status in one place.
          </p>

          <div className="quick-stats">
            <div className="stat">
              <strong>{requests.length}</strong>
              <span>Total Requests</span>
            </div>
            <div className="stat">
              <strong>{pendingCount}</strong>
              <span>Pending</span>
            </div>
            <div className="stat">
              <strong>{resolvedCount}</strong>
              <span>Resolved</span>
            </div>
          </div>
        </div>

        <div className="panel">
          <h2>Why this project is good for beginners</h2>
          <p className="helper">
            It uses one form, one list, and two API routes. That makes it easy to
            understand React state, TypeScript types, and how Next.js connects the
            frontend with backend logic.
          </p>
          <p className="helper">
            Frontend: React form and list. Backend: Node.js runtime through Next.js
            route handlers. Data: simple in-memory array for learning.
          </p>
        </div>
      </section>

      <section className="layout">
        <div className="panel">
          <h2>Submit a New Request</h2>
          <form className="form-grid" onSubmit={handleSubmit}>
            <label>
              Your Name
              <input
                required
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({ ...current, name: event.target.value }))
                }
                placeholder="Enter your name"
              />
            </label>

            <label>
              Room Number
              <input
                required
                value={form.room}
                onChange={(event) =>
                  setForm((current) => ({ ...current, room: event.target.value }))
                }
                placeholder="Example: A-21"
              />
            </label>

            <label>
              Problem Description
              <textarea
                required
                value={form.issue}
                onChange={(event) =>
                  setForm((current) => ({ ...current, issue: event.target.value }))
                }
                placeholder="Describe the issue"
              />
            </label>

            <label>
              Priority
              <select
                value={form.priority}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    priority: event.target.value as FormState["priority"]
                  }))
                }
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </label>

            <div className="button-row">
              <button className="primary-button" type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Request"}
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => setForm(initialForm)}
                disabled={submitting}
              >
                Reset
              </button>
            </div>
          </form>

          {message ? (
            <p className={`message ${messageType}`}>{message}</p>
          ) : null}
        </div>

        <div className="panel">
          <div className="toolbar">
            <div>
              <h2>All Requests</h2>
              <p className="helper">
                View all submitted issues and mark them as resolved.
              </p>
            </div>

            <label>
              Filter
              <select
                value={filter}
                onChange={(event) =>
                  setFilter(event.target.value as "All" | RequestStatus)
                }
              >
                <option value="All">All</option>
                <option value="Pending">Pending</option>
                <option value="Resolved">Resolved</option>
              </select>
            </label>
          </div>

          {filteredRequests.length === 0 ? (
            <div className="empty-state">
              <h3>No requests found</h3>
              <p>Try changing the filter or submit a new issue.</p>
            </div>
          ) : (
            <div className="request-list">
              {filteredRequests.map((request) => (
                <article className="request-card" key={request.id}>
                  <div className="request-top">
                    <div>
                      <h3>{request.issue}</h3>
                      <p className="request-meta">
                        Reported by {request.name} in room {request.room}
                      </p>
                    </div>

                    <button
                      className="status-button"
                      type="button"
                      onClick={() => toggleStatus(request)}
                    >
                      Mark as{" "}
                      {request.status === "Pending" ? "Resolved" : "Pending"}
                    </button>
                  </div>

                  <div className="badge-row">
                    <span className={`badge ${request.status.toLowerCase()}`}>
                      {request.status}
                    </span>
                    <span className={`badge ${request.priority.toLowerCase()}`}>
                      {request.priority} Priority
                    </span>
                  </div>

                  <p className="request-meta">
                    Submitted on{" "}
                    {new Date(request.createdAt).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short"
                    })}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
