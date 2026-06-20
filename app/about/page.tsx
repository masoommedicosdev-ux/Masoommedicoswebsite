import type { Metadata } from "next";
import Link from "next/link";
import { CeoPhoto } from "@/components/shared/ceo-photo";
import { Target, Eye, Heart, Award, Users, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { TEAM_MEMBERS, ACHIEVEMENTS, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Masoom Medicos — Pakistan's trusted medical education platform.",
};

const values = [
  { icon: Heart, title: "Passion for Education", description: "We believe every Pakistani student deserves access to quality medical education." },
  { icon: Target, title: "Excellence", description: "We maintain the highest standards in our content and teaching methodology." },
  { icon: Users, title: "Community", description: "Building a supportive community of future doctors across Pakistan." },
  { icon: Award, title: "Integrity", description: "Honest, transparent, and committed to student success above all." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary/5 to-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">About {SITE_CONFIG.name}</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{SITE_CONFIG.tagline}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="mb-4 text-3xl font-bold">Our Story</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Masoom Medicos was founded with a simple yet powerful vision: to democratize quality medical education for students across Pakistan. We recognized that many talented students lacked access to comprehensive study resources, especially those in smaller cities and remote areas.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                What started as a small initiative has grown into Pakistan&apos;s fastest-growing medical education platform, serving over 10,000 students with expert-led lectures, practice tests, and personalized learning analytics.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((a) => (
                <Card key={a.label}>
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-primary">{a.value}</div>
                    <div className="text-sm text-muted-foreground">{a.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white/40">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <CardContent className="p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-bold">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide accessible, high-quality medical education to every aspiring doctor in Pakistan, regardless of their geographic location or economic background.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Eye className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-xl font-bold">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become the leading medical education platform in South Asia, producing competent, compassionate doctors who serve communities across Pakistan and beyond.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Values" subtitle="The principles that guide everything we do" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <Card key={v.title}>
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <v.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white/40">
        <div className="container mx-auto px-4">
          <SectionHeading title="Why Pakistani Students Trust Us" subtitle="Built by doctors, for future doctors" />
          <div className="mx-auto max-w-3xl space-y-4 text-muted-foreground leading-relaxed">
            <p>Our curriculum is designed by Pakistani medical professionals who understand the unique challenges faced by students in our education system. From provincial board exams to university assessments, our content aligns with what you actually need to know.</p>
            <p>We offer content in accessible formats, affordable pricing, and support in both English and Urdu where applicable. Our platform works on low-bandwidth connections common in many parts of Pakistan.</p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Meet Our Founder" subtitle="Dedicated to your success" />

          {TEAM_MEMBERS.map((member) => (
            <Card key={member.name} className="mx-auto max-w-3xl overflow-hidden">
              <CardContent className="grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:p-8">
                <div className="mx-auto shrink-0 sm:mx-0">
                  <CeoPhoto priority />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-sm font-semibold uppercase tracking-wider text-primary">Leadership</p>
                  <h3 className="mt-1 text-2xl font-bold">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{member.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{member.bio}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Join Our Growing Community</h2>
          <p className="mb-8 text-muted-foreground">Start your medical education journey with us today.</p>
          <Button size="lg" asChild>
            <Link href="/register">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
