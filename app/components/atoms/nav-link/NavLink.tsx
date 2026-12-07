"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/app/lib/utils/cn";

export interface NavLinkProps extends LinkProps {
  children: ReactNode;
  tom?: "escuro" | "claro";
  className?: string;
}

/** Link de menu que se marca sozinho quando a rota atual é a dele. */
export function NavLink({ href, children, tom = "escuro", className, ...props }: NavLinkProps) {
  const pathname = usePathname();
  const ativo = pathname === href.toString();

  return (
    <Link
      href={href}
      aria-current={ativo ? "page" : undefined}
      className={cn(
        "relative py-1 text-sm font-medium transition-colors",
        "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-caramelo after:transition-all",
        ativo ? "after:w-full" : "after:w-0 hover:after:w-full",
        tom === "escuro" ? "text-tinta" : "text-creme",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
