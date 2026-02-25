import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Tag,
  MapPin,
  Clock,
  Phone,
  Search,
  Sparkles,
  Truck,
  ShieldCheck,
  Star,
} from "lucide-react";

// shadcn/ui
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

/**
 * Black Friday Deals (Bin Store) — single-file React site
 * - Tailwind styling
 * - Search + category filter
 * - Sections: Hero, Deals, How it works, Store info, FAQ, Contact
 *
 * Customize:
 * - Update STORE below
 * - Replace sample DEALS with your real items
 */

const STORE = {
  name: "Black Friday Deals",
  tagline: "Clean, modern bin-store finds — priced to move.",
  city: "McAllen, TX",
  address: "1800 S Main St #400, McAllen, TX 78503",
  phone: "901-481-7953",
  hours: [
    { day: "Mon", time: "9:00am – 7:00pm" },
    { day: "Tue", time: "9:00am – 7:00pm" },
    { day: "Wed", time: "9:00am – 7:00pm" },
    { day: "Thu", time: "Closed" },
    { day: "Fri", time: "9:00am – 7:00pm" },
    { day: "Sat", time: "9:00am – 7:00pm" },
    { day: "Sun", time: "9:00am – 7:00pm" },
  ],
  // Put your Google Maps share link here (optional)
  mapsUrl: "",
  // Put your Instagram/TikTok links here (optional)
  socials: {
    instagram: "",
    tiktok: "https://www.tiktok.com/@blackfriday_mcallen?is_from_webapp=1&sender_device=pc",
    facebook: "https://www.facebook.com/share/1DJLizihrw/",
  },
};

const CATEGORIES = [
  "All",
  "Electronics",
  "Home Appliances",
  "Furniture",
  "Perfume",
  "Accessories",
  "Clothing",
  "Bedding & Comfort",
  "Mystery",
];

const DEALS = [
  {
    id: "d1",
    name: "Wireless Earbuds",
    category: "Electronics",
    price: "$12",
    note: "Limited qty",
    rating: 4.6,
  },
  {
    id: "d2",
    name: "Mini Blender",
    category: "Kitchen",
    price: "$9",
    note: "Grab & go",
    rating: 4.3,
  },
  {
    id: "d3",
    name: "LED Strip Lights",
    category: "Home",
    price: "$7",
    note: "Best seller",
    rating: 4.7,
  },
  {
    id: "d4",
    name: "Mystery Tech Box",
    category: "Mystery",
    price: "$15",
    note: "Random goodies",
    rating: 4.2,
  },
  {
    id: "d5",
    name: "Action Figure Set",
    category: "Toys",
    price: "$6",
    note: "New drop",
    rating: 4.4,
  },
  {
    id: "d6",
    name: "Skincare Bundle",
    category: "Beauty",
    price: "$10",
    note: "Fan fave",
    rating: 4.5,
  },
  {
    id: "d7",
    name: "Compact Tool Kit",
    category: "Tools",
    price: "$11",
    note: "Weekend-ready",
    rating: 4.1,
  },
  {
    id: "d8",
    name: "Storage Organizer",
    category: "Home",
    price: "$8",
    note: "Clean setup",
    rating: 4.0,
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const RED = {
  solidBtn: "bg-red-600 hover:bg-red-700 text-white",
  softRing: "ring-1 ring-red-600/20",
  text: "text-red-600",
  pill: "bg-red-600/10 text-red-700 border-red-600/20",
};

function StarRow({ value = 4.5 }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const total = 5;
  return (
    <div className="flex items-center gap-1" aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: total }).map((_, i) => {
        const idx = i + 1;
        const filled = idx <= full;
        const halfFill = !filled && half && idx === full + 1;
        return (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              filled || halfFill ? "opacity-100" : "opacity-30"
            )}
          />
        );
      })}
      <span className="text-xs opacity-70 ml-1">{value.toFixed(1)}</span>
    </div>
  );
}

function SectionTitle({ icon: Icon, kicker, title, sub }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 text-sm opacity-80">
        {Icon ? <Icon className="h-4 w-4" /> : null}
        <span className="uppercase tracking-wider">{kicker}</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-semibold mt-2">{title}</h2>
      {sub ? <p className="mt-2 opacity-80 max-w-2xl">{sub}</p> : null}
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEALS.filter((d) => {
      const catOk = category === "All" || d.category === category;
      const qOk = !q || d.name.toLowerCase().includes(q) || d.note.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, category]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <Hero />

        {/* Deals */}
        <section id="deals" className="px-4 md:px-8 max-w-6xl mx-auto py-12">
          <SectionTitle
            icon={Tag}
            kicker="today's finds"
            title="Fresh deals in the bins"
            sub="Search and filter our sample list. Swap these with your real deals anytime."
          />

          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-6">
            <div className="relative md:max-w-md w-full">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-60" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search deals…"
                className="pl-9"
                aria-label="Search deals"
              />
            </div>

            <div className="w-full md:w-56">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger aria-label="Filter by category">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
              >
                <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <CardTitle className="text-base leading-tight">{d.name}</CardTitle>
                      <Badge variant="secondary" className={cn("rounded-full border", RED.pill)}>
                        {d.category}
                      </Badge>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="text-2xl font-semibold">{d.price}</div>
                      <div className="text-xs opacity-70">{d.note}</div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <StarRow value={d.rating} />
                    <div className="mt-4 flex gap-2">
                      <Button className={cn("w-full rounded-xl", RED.solidBtn)}>Reserve</Button>
                      <Button variant="outline" className="rounded-xl">
                        Share
                      </Button>
                    </div>
                    <p className="text-xs opacity-70 mt-3">
                      In-store prices can change fast. First come, first served.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 opacity-80">No matches. Try a different search.</div>
          ) : null}
        </section>

        {/* How it works */}
        {/* Pricing */}
        <section id="pricing" className="px-4 md:px-8 max-w-6xl mx-auto py-12">
          <SectionTitle
            icon={Tag}
            kicker="pricing schedule"
            title="Prices drop all week"
            sub="Same awesome treasure-hunt vibe — prices get lower as the week goes on."
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <PricePill day="Friday" price="$10" note="Fresh drop" />
            <PricePill day="Saturday" price="$7" note="Still stacked" />
            <PricePill day="Sunday" price="$5" note="Great finds" />
            <PricePill day="Monday" price="$3" note="Solid deals" />
            <PricePill day="Tuesday" price="$2" note="Cheap day" />
            <PricePill day="Wednesday" price="$1" note="Best price" />
            <div className={cn("md:col-span-5 rounded-2xl border p-4", RED.softRing)}>
              <div className="font-medium">Thursday: Closed</div>
              <div className="text-sm opacity-80 mt-1">
                We’re closed on Thursdays so we can reset and get ready for the next drop.
              </div>
            </div>
          </div>

          <p className="text-xs opacity-70 mt-4">
            Prices shown are the usual schedule. Inventory is first come, first served.
          </p>
        </section>

        {/* How it works */}
        <section id="how" className="px-4 md:px-8 max-w-6xl mx-auto py-12">
          <SectionTitle
            icon={Sparkles}
            kicker="how it works"
            title="Simple: come in, dig, score"
            sub="A bin store is a treasure hunt. We sell all kinds of merchandise — electronics, home appliances, furniture, perfume, accessories, clothing, and bedding/comfort items."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InfoCard
              icon={ShoppingBag}
              title="New drops"
              desc="We restock regularly, so there's always something new."
            />
            <InfoCard
              icon={Tag}
              title="Low prices"
              desc="Discounted items that feel like Black Friday all week."
            />
            <InfoCard
              icon={ShieldCheck}
              title="Shop smart"
              desc="Check items before you buy and ask staff if you need help."
            />
          </div>
        </section>

        {/* Store info */}
        <section id="store" className="px-4 md:px-8 max-w-6xl mx-auto py-12">
          <SectionTitle
            icon={MapPin}
            kicker="visit"
            title="Store info"
            sub="Copy/paste your real address, hours, and social links in the STORE object at the top."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Where to find us</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-0.5 opacity-70" />
                  <div>
                    <div className="font-medium">{STORE.city}</div>
                    <div className="opacity-80">{STORE.address}</div>
                    {STORE.mapsUrl ? (
                      <a
                        className="text-sm underline opacity-90"
                        href={STORE.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open in Maps
                      </a>
                    ) : (
                      <div className="text-sm opacity-70">(Add your Google Maps link)</div>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 mt-0.5 opacity-70" />
                  <div>
                    <div className="font-medium">Call/text</div>
                    <div className="opacity-80">{STORE.phone}</div>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 mt-0.5 opacity-70" />
                  <div className="w-full">
                    <div className="font-medium mb-2">Hours</div>
                    <div className="grid grid-cols-2 gap-2 text-sm opacity-90">
                      {STORE.hours.map((h) => (
                        <div key={h.day} className="flex items-center justify-between">
                          <span className="opacity-80">{h.day}</span>
                          <span>{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Perks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Perk icon={Truck} title="Fast restocks" desc="We rotate inventory so you can come back and find new stuff." />
                <Perk icon={ShieldCheck} title="Friendly staff" desc="Ask us where categories are or if you're looking for something specific." />
                <Perk icon={Tag} title="Deal days" desc="Run weekly promos (like $5 day / $2 day) if your store does that." />

                <Separator />

                <div className="text-sm opacity-80">
                  Drop days: Friday is usually the freshest since prices reset and new items hit the floor.
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-4 md:px-8 max-w-6xl mx-auto py-12">
          <SectionTitle
            icon={ShieldCheck}
            kicker="faq"
            title="Questions people ask"
            sub="Keep it simple and honest."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FaqCard
              q="Do you hold items?"
              a="If you want, change this. Example: We can hold for 1 hour with a name + time." 
            />
            <FaqCard
              q="Can I return stuff?"
              a="Bin stores usually have limited returns. Set your policy here." 
            />
            <FaqCard
              q="What payments do you take?"
              a="Put your real payments: cash, card, Apple Pay, etc." 
            />
            <FaqCard
              q="When are new items out?"
              a="Add your restock days + times so people know when to show up." 
            />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-4 md:px-8 max-w-6xl mx-auto py-12 pb-16">
          <SectionTitle
            icon={Phone}
            kicker="contact"
            title="Want a specific item?"
            sub="This form is a front-end demo. Hook it to your email/service later."
          />

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Submitted! (Demo form — connect to email or a backend.)");
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div>
                  <label className="text-sm opacity-80">Name</label>
                  <Input className="mt-2" placeholder="Your name" required />
                </div>
                <div>
                  <label className="text-sm opacity-80">Phone or email</label>
                  <Input className="mt-2" placeholder="you@email.com" required />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm opacity-80">What are you looking for?</label>
                  <Input className="mt-2" placeholder="Example: air fryer, iPhone charger, LEGO…" required />
                </div>
                <div className="md:col-span-2 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between mt-2">
                  <div className="text-xs opacity-70">
                    By submitting, you agree we can contact you back.
                  </div>
                  <Button className="rounded-xl">Send</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-3">
        <a href="#" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl border flex items-center justify-center shadow-sm">
            <Tag className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="font-semibold">{STORE.name}</div>
            <div className="text-xs opacity-70">{STORE.tagline}</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm opacity-90">
          <a className="hover:opacity-70" href="#deals">Deals</a>
          <a className="hover:opacity-70" href="#pricing">Pricing</a>
          <a className="hover:opacity-70" href="#how">How it works</a>
          <a className="hover:opacity-70" href="#store">Store</a>
          <a className="hover:opacity-70" href="#faq">FAQ</a>
          <a className="hover:opacity-70" href="#contact">Contact</a>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="rounded-xl hidden sm:inline-flex">
            <a href="#store">Visit</a>
          </Button>
          <Button asChild className={cn("rounded-xl", RED.solidBtn)}>
            <a href="#deals">Shop deals</a>
          </Button>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="px-4 md:px-8 max-w-6xl mx-auto pt-10 md:pt-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Badge variant="secondary" className="rounded-full">
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> New deals every week
            </span>
          </Badge>
          <h1 className="text-4xl md:text-5xl font-semibold mt-4 leading-[1.05]">
            The bin store where it feels like <span className={cn("underline", RED.text)}>Black Friday</span> every day.
          </h1>
          <p className="mt-4 text-base md:text-lg opacity-80 max-w-xl">
            Come hunt for brand-name items at crazy-low prices. Bring your best digging vibes.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button asChild className={cn("rounded-2xl", RED.solidBtn)}>
              <a href="#deals">See deals</a>
            </Button>
            <Button asChild variant="outline" className="rounded-2xl">
              <a href="#store">Hours & location</a>
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Chip icon={Tag} text="Low prices" />
            <Chip icon={Truck} text="New drops" />
            <Chip icon={ShieldCheck} text="Shop smart" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="relative"
        >
          <Card className="rounded-3xl shadow-sm overflow-hidden">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm opacity-80">Today’s vibe</div>
                  <div className="text-2xl font-semibold mt-1">Treasure hunt mode</div>
                </div>
                <div className="h-12 w-12 rounded-2xl border flex items-center justify-center shadow-sm">
                  <ShoppingBag className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <MiniStat label="Avg. deal" value="$5–$15" />
                <MiniStat label="Categories" value="7+" />
                <MiniStat label="Restocks" value="Weekly" />
                <MiniStat label="Best time" value="Drop day" />
              </div>

              <Separator className="my-6" />

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 opacity-70" />
                <div className="leading-tight">
                  <div className="font-medium">{STORE.city}</div>
                  <div className="text-sm opacity-80">{STORE.address}</div>
                </div>
              </div>

              <div className="mt-5 flex gap-2">
                <Button asChild className={cn("rounded-xl w-full", RED.solidBtn)}>
                  <a href="#store">Plan a visit</a>
                </Button>
                <Button asChild variant="outline" className="rounded-xl">
                  <a href="#contact">Ask us</a>
                </Button>
              </div>

              <p className="mt-4 text-xs opacity-70">
                Replace this card with photos later (bins, shelves, checkout, etc.).
              </p>
            </CardContent>
          </Card>

          <div className="absolute -z-10 -top-8 -right-10 h-40 w-40 rounded-full bg-foreground/5 blur-2xl" />
          <div className="absolute -z-10 -bottom-8 -left-10 h-40 w-40 rounded-full bg-foreground/5 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}

function Chip({ icon: Icon, text }) {
  return (
    <div className="px-3 py-1.5 rounded-full border text-sm opacity-90 flex items-center gap-2">
      <Icon className="h-4 w-4 opacity-70" />
      <span>{text}</span>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-2xl border p-3">
      <div className="text-xs opacity-70">{label}</div>
      <div className="text-lg font-semibold mt-1">{value}</div>
    </div>
  );
}

function InfoCard({ icon: Icon, title, desc }) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-6">
        <div className="h-11 w-11 rounded-2xl border flex items-center justify-center shadow-sm">
          <Icon className="h-5 w-5" />
        </div>
        <div className="mt-4 font-semibold">{title}</div>
        <p className="mt-2 opacity-80">{desc}</p>
      </CardContent>
    </Card>
  );
}

function Perk({ icon: Icon, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <div className="h-10 w-10 rounded-2xl border flex items-center justify-center shadow-sm">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm opacity-80">{desc}</div>
      </div>
    </div>
  );
}

function FaqCard({ q, a }) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-6">
        <div className="font-semibold">{q}</div>
        <p className="mt-2 opacity-80">{a}</p>
      </CardContent>
    </Card>
  );
}

function PricePill({ day, price, note }) {
  return (
    <Card className={cn("rounded-2xl shadow-sm", RED.softRing)}>
      <CardContent className="p-5">
        <div className={cn("text-sm font-medium", RED.text)}>{day}</div>
        <div className="text-3xl font-semibold mt-2">{price}</div>
        <div className="text-xs opacity-70 mt-2">{note}</div>
      </CardContent>
    </Card>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl border flex items-center justify-center shadow-sm">
            <Tag className="h-4 w-4" />
          </div>
          <div>
            <div className="font-semibold leading-tight">{STORE.name}</div>
            <div className="text-xs opacity-70">© {year} • All rights reserved</div>
          </div>
        </div>

        <div className="text-sm opacity-80 flex flex-wrap gap-4 items-center">
          <a className="hover:opacity-70" href="#deals">Deals</a>
          <a className="hover:opacity-70" href="#store">Store</a>
          <a className="hover:opacity-70" href="#contact">Contact</a>

          {STORE.socials.tiktok && (
            <a
              href={STORE.socials.tiktok}
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-70 underline"
            >
              TikTok
            </a>
          )}

          {STORE.socials.facebook && (
            <a
              href={STORE.socials.facebook}
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-70 underline"
            >
              Facebook
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
