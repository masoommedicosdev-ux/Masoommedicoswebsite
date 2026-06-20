import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FooterCategories, FooterQuickLinks } from "@/components/layout/footer-links";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-white/70 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/15">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <span className="text-lg font-bold text-foreground">{SITE_CONFIG.name}</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {SITE_CONFIG.description} Join thousands of Pakistani medical students on their journey to becoming doctors.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <Link className="text-muted-foreground hover:text-foreground" href="/about">About</Link>
              <Link className="text-muted-foreground hover:text-foreground" href="/contact">Contact</Link>
              <Link className="text-muted-foreground hover:text-foreground" href="/testimonials">Testimonials</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <FooterQuickLinks />
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Categories</h3>
            <FooterCategories />
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>{SITE_CONFIG.email}</li>
              <li>{SITE_CONFIG.phone}</li>
              <li>{SITE_CONFIG.address}</li>
            </ul>
            <div className="mt-4">
              <h4 className="mb-2 text-sm font-medium">Newsletter</h4>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input placeholder="Your email" className="h-9 w-full" />
                <Button size="sm" className="w-full sm:w-auto shrink-0">Subscribe</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
          © 2025 Masoom Medicos. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
