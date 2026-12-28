import { Link, useLocation } from "@tanstack/react-router";
import {
  ChevronDown,
  Facebook,
  GraduationCap,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { Fragment, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  ADDRESS_LONG,
  ADDRESS_SHORT,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  JsonLd,
  MAPS_URL,
  MOTTO,
  PHONE_ALT_DISPLAY,
  PHONE_ALT_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_EMAIL,
  SITE_NAME,
  VISIT_NOTE,
  WHATSAPP_URL,
  breadcrumbSchema,
  schoolSchema,
} from "@/lib/seo";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Admissions", to: "/admissions" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

function SchoolCrest({
  className = "",
  alt,
  plate = false,
}: {
  className?: string;
  alt?: string;
  plate?: boolean;
}) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <span
        aria-hidden="true"
        className={`grid shrink-0 place-items-center bg-action text-sm font-black text-action-foreground ${className}`}
      >
        FJS
      </span>
    );
  }
  const classes = [
    "shrink-0 object-contain",
    plate ? "rounded-xl bg-white p-1.5 shadow-lg shadow-black/15 ring-1 ring-paper/15" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <img
      src="/logo.svg"
      alt={alt ?? `${SITE_NAME} logo`}
      width={756}
      height={756}
      onError={() => setMissing(true)}
      className={classes}
    />
  );
}

const socials = [
  { label: "Facebook", href: FACEBOOK_URL, icon: Facebook },
  { label: "Instagram", href: INSTAGRAM_URL, icon: Instagram },
] as const;

const navLinkClass =
  "relative py-1 text-sm font-medium text-paper/65 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-action after:to-gold after:transition-transform after:duration-300 hover:text-paper hover:after:scale-x-100 data-[status=active]:text-gold data-[status=active]:after:scale-x-100";

const menuItemClass =
  "cursor-pointer rounded-lg px-2.5 py-2 text-paper/85 focus:bg-action/15 focus:text-gold [&_svg]:text-gold/80";

export function SiteShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const crumbs = breadcrumbSchema(pathname);

  return (
    <div className="min-h-screen overflow-x-clip bg-night font-display text-paper">
      <JsonLd data={schoolSchema} />
      {crumbs && <JsonLd data={crumbs} />}

      <header className="sticky top-0 z-50 border-b border-paper/10 bg-night/80 backdrop-blur-xl supports-[backdrop-filter]:bg-night/65">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3 rounded-lg">
            <SchoolCrest alt="" plate className="size-11 sm:size-12" />
            <span className="leading-tight">
              <span className="block font-serif text-lg font-semibold tracking-[-0.015em] text-paper sm:text-xl">
                {SITE_NAME}
              </span>
              <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.18em] text-gold sm:text-[11px]">
                {MOTTO}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={navLinkClass}
                {...(item.to === "/" ? { activeOptions: { exact: true } } : {})}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-1.5 lg:flex">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="rounded-full text-paper/75 hover:bg-paper/10 hover:text-gold"
              aria-label={`Call ${PHONE_DISPLAY}`}
            >
              <a href={PHONE_HREF}>
                <Phone />
              </a>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="brand" className="h-10 px-5">
                  Enquire <ChevronDown data-icon="inline-end" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-72 rounded-xl border-paper/15 bg-surface/95 p-2 text-paper shadow-2xl shadow-black/15 backdrop-blur-xl"
              >
                <DropdownMenuLabel className="px-2.5 pb-2 pt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65">
                  Talk to admissions
                </DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem asChild className={menuItemClass}>
                    <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                      <MessageCircle /> WhatsApp us
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className={menuItemClass}>
                    <a href={PHONE_HREF}>
                      <Phone /> Call {PHONE_DISPLAY}
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className={menuItemClass}>
                    <a href={PHONE_ALT_HREF}>
                      <Phone /> Call {PHONE_ALT_DISPLAY}
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className={menuItemClass}>
                    <a href={`mailto:${SITE_EMAIL}`}>
                      <Mail /> Email admissions
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className={menuItemClass}>
                    <a href={MAPS_URL} target="_blank" rel="noreferrer">
                      <MapPin /> Get directions
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator className="my-1.5 bg-paper/10" />
                <DropdownMenuGroup>
                  <DropdownMenuItem asChild className={menuItemClass}>
                    <Link to="/admissions">
                      <GraduationCap /> Admissions steps
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className={menuItemClass}>
                    <Link to="/contact">
                      <Send /> Contact page
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="brand"
                size="icon"
                className="size-10 lg:hidden"
                aria-label="Open navigation"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[88%] overflow-y-auto border-paper/10 bg-night-2 text-paper">
              <SheetHeader className="text-left">
                <SchoolCrest alt="" plate className="size-12" />
                <SheetTitle className="mt-2 font-serif text-2xl font-semibold text-paper">
                  {SITE_NAME}
                </SheetTitle>
                <SheetDescription className="leading-relaxed text-paper/70">
                  {MOTTO}. Explore our school or reach admissions directly.
                </SheetDescription>
              </SheetHeader>
              <nav className="mt-6 flex flex-col" aria-label="Mobile navigation">
                {navigation.map((item, index) => (
                  <Fragment key={item.to}>
                    <SheetClose asChild>
                      <Link
                        to={item.to}
                        className="py-3.5 text-base font-semibold text-paper transition-colors hover:text-gold data-[status=active]:text-gold"
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                    {index < navigation.length - 1 ? <Separator className="bg-paper/10" /> : null}
                  </Fragment>
                ))}
              </nav>
              <div className="mt-6 grid gap-2">
                <Button asChild variant="brand" className="h-11">
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                    <MessageCircle data-icon="inline-start" /> Message us on WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <a href={PHONE_HREF}>
                    <Phone data-icon="inline-start" /> Call {PHONE_DISPLAY}
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <a href={PHONE_ALT_HREF}>
                    <Phone data-icon="inline-start" /> Call {PHONE_ALT_DISPLAY}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {children}

      <footer className="relative isolate overflow-hidden bg-ink pb-24 text-paper/65 lg:pb-0">
        <div
          aria-hidden="true"
          className="blueprint pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-[-6rem] size-[28rem] rotate-45 border border-paper/[0.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-10 size-[18rem] rotate-45 border border-action/15"
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-6 md:grid-cols-[1.25fr_0.65fr_1.1fr] md:py-20">
          <div>
            <div className="flex items-center gap-3.5">
              <SchoolCrest plate className="size-14 sm:size-16" />
              <div>
                <span className="block font-serif text-xl font-semibold text-paper">
                  {SITE_NAME}
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Kwabenya · Accra
                </span>
              </div>
            </div>
            <p className="mt-6 max-w-sm font-serif text-[1.7rem] italic leading-snug text-paper">
              “Our future is <span className="text-gold">bright.</span>”
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/70">
              A Christian-based early childhood and basic school in Franco Estates, Kwabenya — where
              every child is a jewel with extraordinary potential waiting to shine.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <Button
                  key={label}
                  asChild
                  variant="onDark"
                  size="icon"
                  className="rounded-full"
                  aria-label={`${SITE_NAME} on ${label}`}
                >
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <Icon />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </p>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="w-fit text-paper/65 transition-colors hover:text-paper"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Contact
            </p>
            <div className="mt-5 flex flex-col gap-3.5 text-sm">
              <a href={PHONE_HREF} className="flex items-center gap-2.5 hover:text-paper">
                <Phone className="size-4 shrink-0 text-action" /> {PHONE_DISPLAY}
              </a>
              <a href={PHONE_ALT_HREF} className="flex items-center gap-2.5 hover:text-paper">
                <Phone className="size-4 shrink-0 text-action" /> {PHONE_ALT_DISPLAY}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-paper"
              >
                <MessageCircle className="size-4 shrink-0 text-action" /> WhatsApp us
              </a>
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="flex items-center gap-2.5 hover:text-paper"
              >
                <Mail className="size-4 shrink-0 text-action" /> {SITE_EMAIL}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 hover:text-paper"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-action" />{" "}
                <span>{ADDRESS_LONG}</span>
              </a>
              <p className="text-xs leading-relaxed text-paper/70">{VISIT_NOTE}</p>
            </div>
          </div>
        </div>

        <Separator className="relative bg-paper/10" />
        <div className="relative px-5 py-5 text-xs text-paper/70 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row sm:pr-16">
            <span>
              © 2026 {SITE_NAME} · {ADDRESS_SHORT}
            </span>
            <a
              href="https://wa.me/233208460983"
              target="_blank"
              rel="noreferrer"
              className="font-semibold transition-colors hover:text-paper"
            >
              Built by FenWeb Ghana
            </a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-paper/10 bg-night/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-md gap-2">
          <Button asChild variant="outline" size="icon" className="size-11 shrink-0">
            <a href={PHONE_HREF} aria-label={`Call ${PHONE_DISPLAY}`}>
              <Phone />
            </a>
          </Button>
          <Button asChild variant="brand" className="h-11 flex-1">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <MessageCircle data-icon="inline-start" /> WhatsApp us
            </a>
          </Button>
          <Button asChild variant="outline" size="icon" className="size-11 shrink-0">
            <a href={`mailto:${SITE_EMAIL}`} aria-label={`Email ${SITE_EMAIL}`}>
              <Mail />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
