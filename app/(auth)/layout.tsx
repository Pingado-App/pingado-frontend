import type { ReactNode } from "react";
import { AuthTemplate } from "@/app/components/templates/auth/AuthTemplate";

/** Todas as telas de (auth) — entrar e criar conta — usam o mesmo molde. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AuthTemplate>{children}</AuthTemplate>;
}
