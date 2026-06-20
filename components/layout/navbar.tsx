"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { resolveNavHref } from "@/lib/nav";
import { cn, getInitials } from "@/lib/utils";
import { useAuth } from "@/components/auth-provider";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isPortal = pathname.startsWith("/student-portal");
  if (isPortal) return null;

  const isLoggedIn = !!user;

  return (
    <header className="sticky top-0 z-50 w-full glass-panel">
      <nav className="container mx-auto flex h-14 min-h-[3.5rem] items-center justify-between px-4 sm:h-[4.25rem]">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/15 transition-transform group-hover:scale-105">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <div>
            <span className="text-base font-bold tracking-tight text-foreground sm:hidden">Masoommedicos</span>
            <div className="hidden sm:block">
              <span className="text-base font-bold tracking-tight text-foreground">{SITE_CONFIG.name}</span>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Medical Education</p>
            </div>
          </div>
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((link) => {
            const href = resolveNavHref(link, isLoggedIn);
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  "authRequired" in link && link.authRequired && !isLoggedIn && "text-primary/80"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {!loading && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <Avatar className="h-9 w-9 ring-2 ring-primary/20">
                    <AvatarImage src={user.avatarUrl || undefined} />
                    <AvatarFallback className="gradient-primary text-white text-xs">
                      {getInitials(user.name || "U")}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden text-sm font-medium text-muted-foreground sm:block">Account</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 border-border/60 shadow-elevated">
                <DropdownMenuItem asChild>
                  <Link href="/student-portal" className="cursor-pointer">
                    Student Portal
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/student-portal/profile" className="cursor-pointer">
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/student-portal/settings" className="cursor-pointer">
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer text-destructive focus:text-destructive"
                  onClick={async () => {
                    await signOut();
                    router.push("/");
                    router.refresh();
                  }}
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : !loading ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="ghost" className="text-muted-foreground" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button className="shadow-soft" asChild>
                <Link href="/register">Sign Up</Link>
              </Button>
            </div>
          ) : null}

          <button
            className="rounded-lg p-2 text-muted-foreground hover:bg-secondary md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border/60 bg-white/95 md:hidden"
          >
            <div className="container mx-auto space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const href = resolveNavHref(link, isLoggedIn);
                return (
                  <Link
                    key={link.href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm font-medium",
                      pathname === link.href ? "bg-primary/10 text-primary" : "text-muted-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              {!loading && !user && (
                <div className="flex gap-2 pt-4">
                  <Button variant="outline" className="flex-1 bg-white" asChild>
                    <Link href="/login" onClick={() => setMobileOpen(false)}>Login</Link>
                  </Button>
                  <Button className="flex-1" asChild>
                    <Link href="/register" onClick={() => setMobileOpen(false)}>Sign Up</Link>
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
