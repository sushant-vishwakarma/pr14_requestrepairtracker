import RequestTracker from "@/components/RequestTracker";
import { env } from "@/lib/env";
import { getRequests } from "@/lib/store";

export default function HomePage() {
  const requests = getRequests();

  return <RequestTracker appName={env.appName} initialRequests={requests} />;
}
