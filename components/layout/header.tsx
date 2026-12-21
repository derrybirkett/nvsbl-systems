import Link from "next/link";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-mono text-[13px] uppercase tracking-[0.06em] text-foreground",
        className
      )}
    >
      NVSBL.SYSTEMS
    </Link>
  );
}

// One-page site: the wordmark only, no navigation.
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav className="container-site">
        <div className="flex h-[var(--nav-height)] items-center">
          <Wordmark />
        </div>
      </nav>
    </header>
  );
}
