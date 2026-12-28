import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle, Phone, Send } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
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
import {
  PHONE_ALT_DISPLAY,
  PHONE_ALT_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_EMAIL,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from "@/lib/seo";

const BRIGHT_WORDS = ["bright", "brilliant", "radiant", "golden", "shining"] as const;

/** The five-word hero rotation. SSR and reduced-motion both settle on "bright". */
export function BrightWord() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const start = () => {
      window.clearInterval(timer);
      if (reduce.matches) {
        setActive(0);
        return;
      }
      timer = window.setInterval(
        () => setActive((current) => (current + 1) % BRIGHT_WORDS.length),
        2800,
      );
    };

    start();
    reduce.addEventListener("change", start);
    return () => {
      window.clearInterval(timer);
      reduce.removeEventListener("change", start);
    };
  }, []);

  return (
    <span className="bright-rotator">
      {BRIGHT_WORDS.map((word, index) => (
        <span
          key={word}
          className="bright-item"
          data-active={index === active ? "true" : "false"}
          aria-hidden={index === active ? undefined : true}
        >
          <span className="bright-word">{word}</span>
          <span className="bright-period">.</span>
        </span>
      ))}
    </span>
  );
}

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
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase leading-relaxed tracking-[0.2em]",
        onDark ? "text-gold" : "text-trust",
        className,
      )}
    >
      <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rotate-45 bg-action" />
      {children}
    </span>
  );
}

export function Highlight({ children, className }: { children: ReactNode; className?: string }) {
  return <mark className={cn("text-highlight", className)}>{children}</mark>;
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
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="soft-pulse pointer-events-none absolute -right-40 -top-48 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(242,106,27,0.3),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-[8%] size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(125,182,232,0.16),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[7%] top-1/2 hidden size-[23rem] -translate-y-1/2 rotate-45 border border-paper/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[11%] top-1/2 hidden size-[15rem] -translate-y-1/2 rotate-45 border border-action/30 lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24 lg:py-32">
        <div className="max-w-4xl">
          <Eyebrow onDark>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-balance font-serif text-[2.55rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            {withHighlight(title, highlight)}
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">
            {intro}
          </p>
          <div aria-hidden="true" className="gold-rule mt-9 h-px w-28" />
        </div>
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
        "relative isolate overflow-hidden border-t border-paper/[0.06] py-20 sm:py-24 lg:py-28",
        dark ? "bg-ink text-paper" : soft ? "bg-night-2 text-paper" : "bg-night text-paper",
      )}
    >
      {dark ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_84%_14%,rgba(242,106,27,0.2),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-24 size-80 rotate-45 border border-paper/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 left-1/4 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(125,182,232,0.1),transparent_65%)] blur-2xl"
          />
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-72 w-72 bg-[radial-gradient(circle_at_top_right,rgba(242,106,27,0.1),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-28 top-1/3 size-80 rounded-full bg-[radial-gradient(circle,rgba(125,182,232,0.08),transparent_65%)] blur-2xl"
          />
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <Eyebrow onDark={dark}>{eyebrow}</Eyebrow>
        <h2 className="mt-5 max-w-4xl text-balance font-serif text-[2rem] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-[2.65rem] lg:text-[3.05rem]">
          {withHighlight(title, highlight)}
        </h2>
        <div className="mt-10 sm:mt-12">{children}</div>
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
      `WhatsApp is opening with your message ready — press send there to reach us. Prefer to call? ${PHONE_DISPLAY} or ${PHONE_ALT_DISPLAY}.`,
    );
  }

  return (
    <Card className="glass-panel rounded-xl border-paper/10 text-paper shadow-none">
      <form onSubmit={submit}>
        <CardHeader className="p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="mb-3 inline-block h-px w-10 bg-gradient-to-r from-action to-gold"
          />
          <CardTitle className="font-serif text-2xl font-semibold leading-tight tracking-[-0.015em] text-paper sm:text-[1.75rem]">
            {compact ? "Ask us a question" : "Send us an enquiry"}
          </CardTitle>
          <CardDescription className="mt-1 leading-relaxed text-paper/75">
            Fill this in and choose WhatsApp or email — your message opens ready for you to send.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-6 pb-0 sm:px-8">
          <FieldGroup className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="parent-name" className="text-paper/80">
                Parent name
              </FieldLabel>
              <Input
                required
                id="parent-name"
                name="name"
                autoComplete="name"
                className="h-11 border-paper/15 bg-paper/[0.045] text-paper placeholder:text-paper/65 focus-visible:border-action focus-visible:ring-2 focus-visible:ring-action/35"
                placeholder="Your full name"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="phone-number" className="text-paper/80">
                Phone number
              </FieldLabel>
              <Input
                required
                id="phone-number"
                type="tel"
                inputMode="tel"
                name="phone"
                autoComplete="tel"
                className="h-11 border-paper/15 bg-paper/[0.045] text-paper placeholder:text-paper/65 focus-visible:border-action focus-visible:ring-2 focus-visible:ring-action/35"
                placeholder="+233 XX XXX XXXX"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email-address" className="text-paper/80">
                Email <span className="font-normal text-paper/70">(optional)</span>
              </FieldLabel>
              <Input
                id="email-address"
                type="email"
                name="email"
                autoComplete="email"
                className="h-11 border-paper/15 bg-paper/[0.045] text-paper placeholder:text-paper/65 focus-visible:border-action focus-visible:ring-2 focus-visible:ring-action/35"
                placeholder="you@example.com"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="class-of-interest" className="text-paper/80">
                Class of interest
              </FieldLabel>
              <Select name="class" defaultValue="Early Childhood">
                <SelectTrigger
                  id="class-of-interest"
                  className="h-11 w-full border-paper/15 bg-paper/[0.045] text-paper focus:border-action focus:ring-2 focus:ring-action/35"
                >
                  <SelectValue placeholder="Choose a class" />
                </SelectTrigger>
                <SelectContent className="border-paper/15 bg-surface text-paper shadow-2xl shadow-black/15">
                  <SelectGroup>
                    <SelectItem
                      value="Early Childhood"
                      className="focus:bg-action focus:text-action-foreground"
                    >
                      Early Childhood
                    </SelectItem>
                    <SelectItem
                      value="Basic School"
                      className="focus:bg-action focus:text-action-foreground"
                    >
                      Basic School
                    </SelectItem>
                    <SelectItem
                      value="Not sure yet"
                      className="focus:bg-action focus:text-action-foreground"
                    >
                      Not sure yet
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            {!compact && (
              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="message" className="text-paper/80">
                  How can we help?
                </FieldLabel>
                <Textarea
                  required
                  id="message"
                  name="message"
                  rows={4}
                  className="min-h-28 resize-none border-paper/15 bg-paper/[0.045] text-paper placeholder:text-paper/65 focus-visible:border-action focus-visible:ring-2 focus-visible:ring-action/35"
                  placeholder="Tell us about your child and what you would like to know."
                />
              </Field>
            )}
          </FieldGroup>
        </CardContent>

        <CardFooter className="flex flex-col items-stretch gap-4 p-6 sm:p-8">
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
            <Alert role="status" className="border-growth/40 bg-growth/10 text-paper">
              <Check />
              <AlertDescription className="leading-relaxed text-paper">{status}</AlertDescription>
            </Alert>
          ) : (
            <p className="text-xs leading-relaxed text-paper/70">
              Prefer to talk? Call or WhatsApp {PHONE_DISPLAY}, or call {PHONE_ALT_DISPLAY}.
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
    <section className="relative isolate overflow-hidden bg-ink py-20 text-paper sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_22%,rgba(242,106,27,0.24),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 size-80 rotate-45 border border-action/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-14 size-52 rotate-45 border border-paper/10"
      />
      <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-5 sm:px-6 lg:grid-cols-[1.4fr_auto]">
        <div>
          <Eyebrow onDark>Visit Future Jewels School</Eyebrow>
          <h2 className="mt-5 max-w-3xl text-balance font-serif text-[2rem] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-[2.65rem] lg:text-[3rem]">
            {withHighlight(title, highlight)}
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-paper/70">{text}</p>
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
          <Button asChild variant="onDark" className="h-12 px-6 text-base">
            <a href={PHONE_ALT_HREF}>
              <Phone data-icon="inline-start" /> {PHONE_ALT_DISPLAY}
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
      className="fixed bottom-7 right-7 z-40 hidden h-12 w-auto rounded-full px-5 shadow-2xl shadow-black/50 ring-1 ring-gold/40 lg:inline-flex"
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Future Jewels School on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle />
        <span className="hidden text-sm font-semibold sm:inline">Chat with admissions</span>
      </a>
    </Button>
  );
}
