import type { Metadata } from "next";
import AuthShell from "@/components/AuthShell";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Reset password" };

export default function ResetPage() {
  return (
    <AuthShell>
      <AuthForm mode="reset" />
    </AuthShell>
  );
}
