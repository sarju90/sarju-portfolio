"use client";

import { motion } from "framer-motion";
import {
  Bell,
  Bot,
  CalendarDays,
  ChartLine,
  CircleCheckBig,
  Clock,
  CloudRain,
  CreditCard,
  FileText,
  Gauge,
  Image as ImageIcon,
  Languages,
  Layers,
  Leaf,
  LockKeyhole,
  MapPin,
  Mic,
  Package,
  PanelsTopLeft,
  Plug,
  RefreshCw,
  Satellite,
  Search,
  ShieldCheck,
  Shirt,
  Smartphone,
  Sparkles,
  Tag,
  Ticket,
  Truck,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "@/types";

const ICONS: Record<string, LucideIcon> = {
  bell: Bell,
  bot: Bot,
  box: Package,
  calendar: CalendarDays,
  card: CreditCard,
  chart: ChartLine,
  check: CircleCheckBig,
  clock: Clock,
  cloud: CloudRain,
  file: FileText,
  gauge: Gauge,
  globe: Languages,
  image: ImageIcon,
  layers: Layers,
  layout: PanelsTopLeft,
  leaf: Leaf,
  lock: LockKeyhole,
  map: MapPin,
  mic: Mic,
  phone: Smartphone,
  plug: Plug,
  repeat: RefreshCw,
  satellite: Satellite,
  search: Search,
  shield: ShieldCheck,
  shirt: Shirt,
  sparkles: Sparkles,
  tag: Tag,
  ticket: Ticket,
  truck: Truck,
  user: UserRound,
  users: UsersRound,
};

// Which cards are two columns wide, so that every list fills a three-column grid exactly.
const WIDE: Record<number, number[]> = { 5: [0], 6: [0, 3, 4], 7: [0, 3], 8: [0] };
const BADGES = ["bg-ember text-bark", "bg-sky text-bark", "bg-petal text-bark", "bg-cobalt text-white"];

export default function Features({ items }: { items: Project["features"] }) {
  const wide = WIDE[items.length] ?? [];
  return (
    <div className="bg-leaf p-5 pt-10 pb-10 md:p-12">
      <h4 className="display text-[clamp(2rem,4.4vw,3.5rem)]">What it does</h4>
      <ul className="mt-7 grid gap-3 md:mt-9 md:grid-cols-3 md:gap-4">
        {items.map((f, i) => {
          const Icon = ICONS[f.icon];
          const lead = i === 0;
          return (
            <motion.li
              key={f.title}
              initial={{ y: 36, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 140, damping: 18, delay: (i % 3) * 0.06 }}
              className={`group flex gap-4 rounded-[1.5rem] p-5 md:flex-col md:justify-between md:gap-8 md:p-6 ${
                wide.includes(i) ? "md:col-span-2" : ""
              } ${lead ? "bg-cobalt text-white" : "bg-white"}`}
            >
              <span
                className={`flex size-13 shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12 ${
                  lead ? "bg-leaf text-bark" : BADGES[i % BADGES.length]
                }`}
              >
                <Icon size={24} strokeWidth={2.2} aria-hidden />
              </span>
              <span>
                <strong className={`block leading-tight font-semibold tracking-tight ${lead ? "text-2xl md:text-3xl" : "text-xl"}`}>
                  {f.title}
                </strong>
                <span className={`mt-1.5 block max-w-[46ch] ${lead ? "text-lg" : ""}`}>{f.text}</span>
              </span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
