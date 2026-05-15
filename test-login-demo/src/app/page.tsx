"use client";

import Link from "next/link";
import { Button, Input } from "pathum-ds-library";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left panel — brand */}
      <aside
        className="hidden w-[45%] min-h-screen flex-col justify-center lg:flex"
        style={{
          backgroundColor: "var(--color-bg-brand-section)",
          padding: "var(--spacing-12)",
        }}
      >
        <div className="flex flex-col" style={{ gap: "var(--spacing-2)" }}>
          <h1
            style={{
              color: "var(--color-text-white)",
              fontSize: "var(--text-display-md)",
              lineHeight: "var(--text-display-md--line-height)",
              letterSpacing: "var(--text-display-md--letter-spacing)",
              fontWeight: "var(--font-weight-bold)",
            }}
          >
            Start your journey with us.
          </h1>
          <p
            style={{
              color: "var(--color-brand-200)",
              fontSize: "var(--text-md)",
              lineHeight: "var(--text-md--line-height)",
            }}
          >
            Discover a better way to manage your work and team in one place.
          </p>
        </div>
      </aside>

      {/* Right panel — form */}
      <section
        className="flex min-h-screen flex-1 items-center justify-center"
        style={{
          backgroundColor: "var(--color-bg-secondary)",
          padding: "var(--spacing-8)",
        }}
      >
        <article
          className="flex w-full flex-col"
          style={{
            maxWidth: "var(--width-xs)",
            gap: "var(--spacing-6)",
            padding: "var(--spacing-8)",
            backgroundColor: "var(--color-bg-primary)",
            borderRadius: "var(--spacing-2xl)",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          <header className="flex flex-col" style={{ gap: "var(--spacing-2)" }}>
            <h2
              style={{
                color: "var(--color-text-primary)",
                fontSize: "var(--text-xl)",
                lineHeight: "var(--text-xl--line-height)",
                fontWeight: "var(--font-weight-semibold)",
              }}
            >
              Welcome back
            </h2>
            <p
              style={{
                color: "var(--color-text-tertiary)",
                fontSize: "var(--text-sm)",
                lineHeight: "var(--text-sm--line-height)",
              }}
            >
              Sign in to your account to continue.
            </p>
          </header>

          <form
            className="flex flex-col"
            style={{ gap: "var(--spacing-4)" }}
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <Input
              label="Email"
              placeholder="samp@untitledui.com"
              size="md"
              className="w-full"
            />
            <Input
              label="Password"
              placeholder="Enter your password"
              size="md"
              className="w-full"
            />

            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center" style={{ gap: "var(--spacing-2)" }}>
                <input
                  type="checkbox"
                  name="remember"
                  className="shrink-0 border"
                  style={{
                    width: "var(--spacing-4)",
                    height: "var(--spacing-4)",
                    borderRadius: "var(--radius-sm)",
                    borderColor: "var(--color-border-primary)",
                    accentColor: "var(--color-fg-brand-primary)",
                  }}
                />
                <span
                  style={{
                    color: "var(--color-text-secondary)",
                    fontSize: "var(--text-sm)",
                    lineHeight: "var(--text-sm--line-height)",
                  }}
                >
                  Remember me
                </span>
              </label>
              <Link
                href="#"
                style={{
                  color: "var(--color-fg-brand-primary)",
                  fontSize: "var(--text-sm)",
                  lineHeight: "var(--text-sm--line-height)",
                  fontWeight: "var(--font-weight-medium)",
                }}
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              hierarchy="primary"
              size="md"
              className="w-full justify-center"
            >
              Sign in
            </Button>
          </form>

          <footer
            className="text-center"
            style={{
              fontSize: "var(--text-sm)",
              lineHeight: "var(--text-sm--line-height)",
            }}
          >
            <span style={{ color: "var(--color-text-tertiary)" }}>
              Don&apos;t have an account?{" "}
            </span>
            <Link
              href="#"
              style={{
                color: "var(--color-fg-brand-primary)",
                fontWeight: "var(--font-weight-medium)",
              }}
            >
              Sign up
            </Link>
          </footer>
        </article>
      </section>
    </div>
  );
}
