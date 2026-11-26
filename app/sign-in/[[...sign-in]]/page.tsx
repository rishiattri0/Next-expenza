// app/sign-in/[[...sign-in]]/page.tsx
"use client";

import { SignIn } from "@clerk/nextjs";
import AuthShell from "@/components/auth-shell";

export default function SignInPage() {
  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to Expenza"
      subtitle="Pick up where you left off and check today's spending."
    >
      <SignIn
        appearance={{
          elements: {
            rootBox: "w-full",
            cardBox: "bg-transparent! shadow-none! border-0! w-full p-2.5",
            card: "bg-transparent! shadow-none! border-0! p-0!",
            header: "hidden!",
            headerTitle: "hidden",
            headerSubtitle: "hidden",
            logoBox: "hidden",
            formButtonPrimary:
              "bg-gradient-to-b from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 text-white font-semibold rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_26px_-12px_rgba(37,99,235,0.9)]",
            formFieldInput:
              "rounded-xl border border-[var(--panel-border)] bg-[var(--field-bg)] text-[var(--text-strong)] focus:ring-2 focus:ring-blue-500/40",
            formFieldLabel: "text-[var(--text-soft)]",
            footerActionLink: "text-blue-400 hover:text-blue-300 font-semibold",
            footerActionText: "text-[var(--text-soft)]",
            socialButtonsBlockButton:
              "rounded-xl border border-[var(--panel-border)] bg-[var(--field-bg)] text-[var(--text-strong)] hover:border-blue-400/40",
            socialButtonsBlockButtonText: "font-medium",
            dividerLine: "bg-[var(--hairline)]",
            dividerText: "text-[var(--text-soft)]",
            identityPreviewEditButton: "text-blue-400",
            formResendCodeLink: "text-blue-400",
            otpCodeFieldInput:
              "rounded-lg border border-[var(--panel-border)] bg-[var(--field-bg)] text-[var(--text-strong)]",
            alertText: "text-sm",
          },
          options: {
            socialButtonsPlacement: "bottom",
            socialButtonsVariant: "blockButton",
          },
        }}
      />
    </AuthShell>
  );
}
