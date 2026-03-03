// app/page.tsx

import { signIn } from "@/lib/auth";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body items-center text-center gap-6">
          <div>
            <h1 className="text-4xl font-bold text-primary">Habify</h1>
            <p className="text-base-content/60 mt-2">
              Build habits. Earn Aura. Rule the leaderboard.
            </p>
          </div>

          <div className="divider">Get Started</div>

          <form
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/dashboard" });
            }}
            className="w-full"
          >
            <button type="submit" className="btn btn-primary w-full">
              Continue with Google
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
