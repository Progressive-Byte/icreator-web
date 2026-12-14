"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { adminInput, adminLabel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { ApiError } from "@/lib/api/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, ready, signIn } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (ready && user) {
      router.replace("/admin");
    }
  }, [ready, user, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await signIn(email.trim(), password);
      router.replace("/admin");
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : "Could not sign in. Check the API is running and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-navy px-4 py-12 text-mist">
      <div className="w-full max-w-[420px]">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Image
            src="/footer-logo.svg"
            alt="iCreator"
            width={1200}
            height={148}
            className="h-5 w-auto"
            priority
          />
          <div>
            <h1 className="text-[26px] font-normal leading-tight tracking-[-0.02em] text-white">
              Admin sign in
            </h1>
            <p className="mt-2 text-[14px] text-body">
              Manage the portfolio and read contact enquiries.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-2xl border border-white/[0.1] bg-white/[0.03] p-6 sm:p-8"
        >
          <label className={adminLabel} htmlFor="admin-email">
            Email
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={adminInput}
              placeholder="admin@icreator.com"
              suppressHydrationWarning
            />
          </label>

          <label className={adminLabel} htmlFor="admin-password">
            Password
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={adminInput}
              placeholder="••••••••"
              suppressHydrationWarning
            />
          </label>

          {error ? (
            <p role="alert" className="text-[13px] leading-[1.5] text-[#ff8a8a]">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className={buttonStyles({
              variant: "cta",
              size: "md",
              className: "mt-2 h-[46px] w-full text-[15px] font-semibold",
            })}
          >
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-5 text-center text-[12px] leading-[1.5] text-white/40">
          Create the first account with <code className="text-white/60">npm run admin:create</code>.
        </p>
      </div>
    </div>
  );
}
