import { Zap } from "lucide-react";
import { APP_NAME, APP_TAGLINE } from "@/constants";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
            <Zap className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">{APP_NAME}</span>
        </div>
        <div className="relative space-y-4">
          <h1 className="text-3xl font-semibold leading-tight">
            One console for every business, worker, and shift.
          </h1>
          <p className="max-w-md text-primary-foreground/80">
            Approve businesses, resolve complaints, and watch platform health in
            real time — all from a single admin surface.
          </p>
        </div>
        <p className="relative text-sm text-primary-foreground/70">{APP_TAGLINE}</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
