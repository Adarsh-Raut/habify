// app/dashboard/page.tsx

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) redirect("/login");

  return (
    <main className="min-h-screen bg-base-200 p-8">
      <h1 className="text-2xl font-bold">Welcome, {session.user.name} 👋</h1>
      <p className="text-base-content/60">{session.user.email}</p>
    </main>
  );
}
