import Image from "next/image";
import { BedDouble, ExternalLink, Languages, Lock, RefreshCw, Save, UserRound, WifiOff, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { Reveal } from "../Reveal";
import { asset } from "@/lib/site";
import { SectionHeading } from "../SectionHeading";

const ICONS: Record<string, LucideIcon> = { lock: Lock, refresh: RefreshCw, user: UserRound, languages: Languages };

export function Bento({ dict }: { dict: Dictionary["bento"] }) {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />

        <div className="mt-16 grid gap-4 md:grid-cols-6">
          {/* Booking handoff: wide card */}
          <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-teal to-teal-dark p-7 text-white sm:p-9 md:col-span-4">
            <div aria-hidden className="absolute -right-10 -top-10 size-56 rounded-full bg-white/10 blur-2xl" />
            <div className="relative grid items-end gap-8 sm:grid-cols-[1fr_auto]">
              <div>
                <span className="flex size-11 items-center justify-center rounded-2xl bg-white/15">
                  <BedDouble className="size-5" />
                </span>
                <h3 className="mt-6 max-w-sm font-display text-2xl font-bold leading-tight">{dict.booking.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/80">{dict.booking.body}</p>
              </div>
              <ul className="grid grid-cols-2 gap-2 sm:w-56 sm:grid-cols-1">
                {dict.booking.partners.map((p) => (
                  <li
                    key={p}
                    className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-navy shadow-sm"
                  >
                    {p}
                    <ExternalLink className="size-3.5 text-teal" />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Explicit save + offline */}
          <Reveal delay={0.05} className="relative overflow-hidden rounded-[1.75rem] bg-sun-soft p-7 md:col-span-2">
            <div className="flex gap-2">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-white text-[#9a6a00] shadow-sm">
                <Save className="size-5" />
              </span>
              <span className="flex size-11 items-center justify-center rounded-2xl bg-white text-[#9a6a00] shadow-sm">
                <WifiOff className="size-5" />
              </span>
            </div>
            <h3 className="mt-6 font-display text-xl font-bold text-navy">{dict.save.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{dict.save.body}</p>
            <div className="relative -mb-7 mt-6 h-36 overflow-hidden">
              <Image
                src={asset("/screens/trips.png")}
                alt=""
                width={294}
                height={640}
                sizes="240px"
                className="mx-auto w-60 rounded-t-3xl shadow-lg ring-1 ring-black/5"
              />
            </div>
          </Reveal>

          {dict.small.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Lock;
            return (
              <Reveal
                key={item.title}
                delay={0.05 * (i + 2)}
                className="rounded-[1.75rem] bg-surface p-6 ring-1 ring-hairline transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:shadow-navy/5 md:col-span-3 lg:col-span-3 xl:col-span-3"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-teal-soft text-teal">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.body}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
