import { redirect } from "next/navigation";

// Middleware already gates every route behind the passcode, so by the time this renders the
// visitor is authenticated — just send them on to the dashboard.
export default function RootPage() {
  redirect("/dashboard");
}
