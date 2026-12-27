import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle, Phone, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { PHONE_DISPLAY, PHONE_HREF, SITE_EMAIL, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/seo";

export function Eyebrow({
  children,
  onDark = false,
  className,
}: {
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <Badge
      variant={onDark ? "onDark" : "soft"}
      className={cn(
        "w-fit max-w-full gap-2 whitespace-normal rounded-full px-3 py-1 text-left text-xs font-semibold uppercase leading-relaxed tracking-[0.12em]",
        className,
      )}
    >
      <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rotate-45 bg-current" />
      {children}
    </Badge>
  );
}

export function Highlight({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <mark
      className={cn("box-decoration-clone bg-action px-[0.1em] text-action-foreground", className)}
    >
      {children}
    </mark>
  );
}

function withHighlight(title: string, highlight?: string) {
  if (!highlight) return title;
  const start = title.indexOf(highlight);
  if (start === -1) return title;
  return (
    <>
      {title.slice(0, start)}
      <Highlight>{highlight}</Highlight>
      {title.slice(start + highlight.length)}
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  intro,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  intro: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_20%,rgba(233,117,42,0.18),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-24 size-[26rem] rotate-45 border border-paper/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-16 size-56 rotate-45 border border-action/30"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
        <Eyebrow onDark>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-balance font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
          {withHighlight(title, highlight)}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">{intro}</p>
      </div>
    </section>
  );
}

export function Section({
  eyebrow,
  title,
  highlight,
  children,
  dark = false,
  soft = false,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  children: ReactNode;
  dark?: boolean;
  soft?: boolean;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden py-16 sm:py-20 lg:py-24",
        dark ? "bg-ink text-paper" : soft ? "bg-paper-2 text-ink" : "bg-paper text-ink",
      )}
    >
      {dark ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(233,117,42,0.14),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rotate-45 border border-paper/10"
          />
        </>
      ) : null}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <Eyebrow onDark={dark}>{eyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-3xl text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.015em] sm:text-4xl lg:text-[2.6rem]">
          {withHighlight(title, highlight)}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const className = String(data.get("class") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const lines = [
      "Hello Future Jewels School,",
      "",
      "I would like to ask about admissions.",
      `Parent name: ${name}`,
      `Phone: ${phone}`,
      ...(email ? [`Email: ${email}`] : []),
      `Class of interest: ${className}`,
      ...(message ? [`Message: ${message}`] : []),
    ];
    const body = lines.join("\n");
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;

    if (submitter?.value === "email") {
      window.location.href = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(
        `Admissions enquiry from ${name}`,
      )}&body=${encodeURIComponent(body)}`;
      setStatus(
        `Your email app is opening with the message ready to send. You can also write to ${SITE_EMAIL} directly.`,
      );
      return;
    }

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setStatus(
      `WhatsApp is opening with your message ready — press send there to reach us. Prefer to call? ${PHONE_DISPLAY}.`,
    );
  }

  return (
    <Card className="border-ink/10 shadow-xl shadow-ink/20">
      <form onSubmit={submit}>
        <CardHeader>
          <CardTitle className="font-serif text-2xl font-semibold leading-tight tracking-[-0.01em] text-ink">
            {compact ? "Ask us a question" : "Send us an enquiry"}
          </CardTitle>
          <CardDescription className="leading-relaxed text-ink-soft">
            Fill this in and choose WhatsApp or email — your message opens ready for you to send.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <FieldGroup className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="parent-name">Parent name</FieldLabel>
              <Input
                required
                id="parent-name"
                name="name"
                autoComplete="name"
                className="h-10"
                placeholder="Your full name"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="phone-number">Phone number</FieldLabel>
              <Input
                required
                id="phone-number"
                type="tel"
                inputMode="tel"
                name="phone"
                autoComplete="tel"
                className="h-10"
                placeholder="+233 XX XXX XXXX"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email-address">
                Email <span className="font-normal text-muted-foreground">(optional)</span>
              </FieldLabel>
              <Input
                id="email-address"
                type="email"
                name="email"
                autoComplete="email"
                className="h-10"
                placeholder="you@example.com"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="class-of-interest">Class of interest</FieldLabel>
              <Select name="class" defaultValue="Early Childhood">
                <SelectTrigger id="class-of-interest" className="h-10 w-full">
                  <SelectValue placeholder="Choose a class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="Early Childhood">Early Childhood</SelectItem>
                    <SelectItem value="Basic School">Basic School</SelectItem>
                    <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            {!compact && (
              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="message">How can we help?</FieldLabel>
                <Textarea
                  required
                  id="message"
                  name="message"
                  rows={4}
                  className="min-h-28 resize-none"
                  placeholder="Tell us about your child and what you would like to know."
                />
              </Field>
            )}
          </FieldGroup>
        </CardContent>

        <CardFooter className="flex flex-col items-stretch gap-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="submit"
              name="via"
              value="whatsapp"
              variant="brand"
              className="h-11 flex-1"
            >
              <MessageCircle data-icon="inline-start" /> Send on WhatsApp
            </Button>
            <Button
              type="submit"
              name="via"
              value="email"
              variant="outline"
              className="h-11 flex-1"
            >
              <Send data-icon="inline-start" /> Send by email
            </Button>
          </div>

          {status ? (
            <Alert role="status" className="border-growth/60 bg-tint">
              <Check />
              <AlertDescription className="leading-relaxed text-ink">{status}</AlertDescription>
            </Alert>
          ) : (
            <p className="text-xs leading-relaxed text-ink-soft">
              Prefer to talk? Call or WhatsApp {PHONE_DISPLAY}.
            </p>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}

export function CtaBand({
  title = "Come and see our school for yourself.",
  highlight,
  text = "The best way to understand Future Jewels School is to visit. Tell us a little about your child and we will help you take the next step.",
}: {
  title?: string;
  highlight?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-paper sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_25%,rgba(233,117,42,0.16),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-80 rotate-45 border border-action/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-12 size-52 rotate-45 border border-paper/10"
      />
      <div className="relative mx-auto grid max-w-7xl items-end gap-8 px-5 sm:px-6 lg:grid-cols-[1.4fr_auto]">
        <div>
          <Eyebrow onDark>Visit Future Jewels School</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.015em] sm:text-4xl">
            {withHighlight(title, highlight)}
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-paper/70">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="brand" className="h-12 px-6 text-base">
            <Link to="/contact">
              Contact Admissions <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
          <Button asChild variant="onDark" className="h-12 px-6 text-base">
            <a href={PHONE_HREF}>
              <Phone data-icon="inline-start" /> {PHONE_DISPLAY}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppButton() {
  return (
    <Button
      asChild
      variant="brand"
      size="icon"
      className="fixed bottom-24 right-4 z-40 size-12 rounded-full shadow-xl ring-4 ring-ink/10 lg:bottom-6 lg:right-6"
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Future Jewels School on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle />
      </a>
    </Button>
  );
}
