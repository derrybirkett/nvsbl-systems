import Link from "next/link";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-site flex flex-col justify-between gap-4 py-8 md:flex-row md:items-center">
        <p className="meta">NVSBL.SYSTEMS</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="meta hover:text-foreground">
            Privacy
          </Link>
          <Link href="/terms" className="meta hover:text-foreground">
            Terms
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
