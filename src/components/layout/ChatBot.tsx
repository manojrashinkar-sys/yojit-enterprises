"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, MessageSquareText, SendHorizontal, X } from "lucide-react";

import { company, contact, developerCredit, withBasePath } from "@/config/site";
import { telHref, mailtoHref, whatsappHref } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

/**
 * Site assistant — keyword-matched answers. No AI, no backend, no API key,
 * nothing a visitor types leaves the page. Anything it cannot answer is
 * handed to the proprietor on WhatsApp with the visitor's question prefilled.
 *
 * It also hosts the greeting-card maker (public/card.html) in an iframe, so a
 * visitor can make a card without leaving the page.
 *
 * Placement: bottom-left. The right edge belongs to the floating WhatsApp
 * button on desktop, and on mobile the launcher sits above the sticky contact
 * bar rather than on it.
 */

type Action =
  | { kind: "link"; label: string; href: string }
  | { kind: "external"; label: string; href: string }
  | { kind: "card"; label: string };

interface Topic {
  id: string;
  keys: string[];
  chip?: string;
  text: string;
  actions?: Action[];
}

interface Message {
  id: number;
  who: "me" | "bot";
  text: string;
  actions?: Action[];
  typing?: boolean;
}

const wa = (q: string, label = "Ask on WhatsApp →"): Action => ({
  kind: "external",
  label,
  href: whatsappHref(`Hello ${company.name},\n\n${q}`),
});

const product = (slug: string, label: string): Action => ({
  kind: "link",
  label,
  href: `/products/${slug}`,
});

const TOPICS: Topic[] = [
  {
    id: "products",
    keys: ["product", "products", "equipment", "machine", "machinery", "range", "catalogue", "catalog", "what do you"],
    chip: "🏭 Products",
    text: "We design, manufacture, install and commission:\n• Milk processing equipment\n• Paneer & cheese plants\n• Storage tanks & silos\n• CIP systems\n• Packaging machinery\n• SS pipelines & fittings\n• Automation & electrical panels",
    actions: [{ kind: "link", label: "See all products →", href: "/products" }],
  },
  {
    id: "milk",
    keys: ["milk", "pasteur", "pasteuriser", "pasteurizer", "pasteurization", "pasteurisation", "chiller", "homogen", "separator", "cream", "ice cream", "दूध"],
    text: "🥛 Milk processing: pasteurisation plants, plate heat exchangers, homogenisers, cream separators, chillers and ice-cream plant equipment — sized to your daily capacity.",
    actions: [product("milk-processing", "Milk processing equipment →"), wa("I would like details on milk processing / pasteurisation equipment.")],
  },
  {
    id: "paneer",
    keys: ["paneer", "cheese", "khoa", "khova", "curd", "dahi", "ghee", "पनीर"],
    text: "🧀 Paneer & cheese: continuous paneer making plants, pressing, cutting and moulds, with manual to fully automatic options.",
    actions: [product("paneer-cheese", "Paneer & cheese equipment →"), wa("I would like details on a paneer / cheese plant.")],
  },
  {
    id: "storage",
    keys: ["tank", "silo", "storage", "vessel", "bmc", "bulk", "tanker", "kl", "litre", "liter"],
    text: "🛢 Storage & handling: milk silos (5 KL – 100 KL), horizontal / vertical storage tanks, process vessels and milk transport tanks in SS304 / SS316.",
    actions: [product("storage-handling", "Storage & handling →"), wa("I would like details on milk storage tanks / silos.")],
  },
  {
    id: "cip",
    keys: ["cip", "clean in place", "clean-in-place", "cleaning", "wash"],
    text: "🧼 CIP (Clean-in-Place) systems: single, two and three-tank configurations, manual to PLC-controlled cycles.",
    actions: [product("cip-systems", "CIP systems →")],
  },
  {
    id: "packaging",
    keys: ["packaging", "packing", "pouch", "filling", "cup", "sealing", "pack"],
    text: "📦 Packaging machinery for milk pouches, curd / lassi cups, paneer and ghee.",
    actions: [product("packaging-machinery", "Packaging machinery →")],
  },
  {
    id: "pipes",
    keys: ["pipe", "pipeline", "fitting", "fittings", "valve", "ss304", "ss316", "stainless", "fabrication", "bend", "tee"],
    text: "🔧 SS304 / SS316 dairy pipelines, fabrication work and hygienic fittings — valves, bends, tees, unions and clamps.",
    actions: [product("fabrication-pipelines", "Fabrication & pipelines →"), product("dairy-fittings", "Dairy fittings →")],
  },
  {
    id: "automation",
    keys: ["automation", "plc", "scada", "panel", "electrical", "control", "automatic"],
    text: "⚙️ Automation & electrical: PLC / SCADA control, MCC panels and plant-wide electrical work.",
    actions: [product("automation-electrical", "Automation & electrical →")],
  },
  {
    id: "turnkey",
    keys: ["turnkey", "complete plant", "full plant", "new plant", "new dairy", "setup", "set up", "start a dairy", "project", "layout", "consult"],
    chip: "🏗 Turnkey plant",
    text: "🏗 We set up complete turnkey dairy plants — from layout and equipment to installation, commissioning and trial runs. Share your capacity and location to get started.",
    actions: [{ kind: "link", label: "Our projects →", href: "/projects" }, wa("I am planning a turnkey dairy plant. Capacity:\nLocation:")],
  },
  {
    id: "price",
    keys: ["price", "cost", "rate", "quote", "quotation", "budget", "estimate", "how much", "किंमत", "भाव"],
    chip: "💰 Get a quote",
    text: "💰 Pricing depends on capacity, material (SS304 / SS316) and automation level. Send us your requirement and we'll reply with a quotation.",
    actions: [{ kind: "link", label: "Request a quote →", href: "/contact#enquiry" }, wa("I would like a quotation.\nProduct:\nCapacity:\nLocation:", "Quote on WhatsApp →")],
  },
  {
    id: "service",
    keys: ["install", "installation", "commission", "service", "support", "maintenance", "repair", "after sales", "after-sales", "spare", "amc"],
    text: "🛠 We handle installation, commissioning, operator training and after-sales support for the equipment we supply.",
    actions: [wa("I need installation / service support.")],
  },
  {
    id: "where",
    keys: ["address", "where", "location", "located", "office", "map", "nashik", "visit", "पत्ता"],
    chip: "📍 Location",
    text: `📍 ${company.name}\n${contact.address.line1}, ${contact.address.line2}, ${contact.address.line3}, ${contact.address.city}, ${contact.address.state} – ${contact.address.postalCode}`,
    actions: [{ kind: "external", label: "Open in Google Maps →", href: contact.googleMapsUrl }],
  },
  {
    id: "contact",
    keys: ["phone", "call", "contact", "number", "mobile", "email", "mail", "whatsapp", "rakesh", "owner", "talk", "speak"],
    chip: "📞 Contact",
    text: `📞 ${contact.personName}, ${contact.personRole}\n${contact.phoneDisplay}\n${contact.email}`,
    actions: [
      { kind: "external", label: "Call now →", href: telHref },
      { kind: "external", label: "Email →", href: mailtoHref },
      wa("I would like to discuss my requirement.", "WhatsApp →"),
    ],
  },
  {
    id: "card",
    keys: ["card", "greeting", "birthday", "anniversary", "diwali", "wish", "wishes", "festival", "new year", "शुभेच्छा"],
    chip: "🎉 Greeting card",
    text: "🎉 Make a free greeting card with your own photo — birthday, anniversary, Diwali, New Year.\nYour photo never leaves your phone.",
    actions: [{ kind: "card", label: "Make a card →" }],
  },
  {
    id: "developer",
    keys: [
      "developer", "website developed", "site developed", "developed this", "developed by",
      "designer", "designed this", "designed by", "who designed", "who made", "who built", "who created",
      "made this website", "made this site", "built this website", "created this website",
      "web design", "website design", "site design", "web services", "manoj", "rashinkar",
      "website like this", "need a website", "make a website", "make my website", "website for my",
      "वेबसाइट कोणी", "बनवली", "डेव्हलपर",
    ],
    text: `💻 This website was designed & developed by Web Services by Manoj Rashinkar Venture: fast, mobile-friendly business websites, complete with chat assistants like me and branded greeting-card tools.\n\nWant a website like this for your business?`,
    actions: [
      { kind: "external", label: "Visit Web Services by Manoj Rashinkar Venture →", href: developerCredit.href },
    ],
  },
  {
    id: "hi",
    keys: ["hello", "hi", "hey", "namaste", "namaskar", "नमस्कार", "good morning", "good evening"],
    text: "Hello 👋 How can we help? Pick a topic below or type your question.",
  },
  {
    id: "thanks",
    keys: ["thank", "thanks", "ok", "okay", "great", "धन्यवाद"],
    text: "Thank you 🙏 Feel free to reach out any time.",
  },
];

const CHIPS = TOPICS.filter((t) => t.chip);
const GREETING = `Hello 👋 Welcome to ${company.name}.\nAsk about our dairy equipment, turnkey plants, pricing or location.`;

/** Score = total length of matched keywords, so specific phrases win. */
function findTopic(text: string): Topic | null {
  const q = ` ${text.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{M}\p{N}\s-]/gu, " ")} `;
  let best: Topic | null = null;
  let score = 0;
  for (const t of TOPICS) {
    const s = t.keys.reduce((n, k) => {
      const key = k.toLowerCase();
      // Short ASCII keys ("hi", "ok", "kl") must match a whole word, or "hi"
      // would fire inside "machine" and "ok" inside "book".
      const hit = key.length <= 3 && /^[a-z]+$/.test(key) ? q.includes(` ${key} `) : q.includes(key);
      return n + (hit ? key.length : 0);
    }, 0);
    if (s > score) {
      best = t;
      score = s;
    }
  }
  return best;
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [cardMode, setCardMode] = useState(false);
  const [cardLoaded, setCardLoaded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const greeted = useRef(false);

  const push = (m: Omit<Message, "id">) => {
    const id = nextId.current++;
    setMessages((list) => [...list, { ...m, id }]);
    return id;
  };

  const reply = (text: string, actions?: Action[]) => {
    const id = push({ who: "bot", text: "", typing: true });
    window.setTimeout(() => {
      setMessages((list) => list.map((m) => (m.id === id ? { ...m, text, actions, typing: false } : m)));
    }, 550);
  };

  const toggle = (next: boolean) => {
    setOpen(next);
    setSeen(true);
    if (next && !greeted.current) {
      greeted.current = true;
      reply(GREETING);
    }
    if (next && window.matchMedia("(hover: hover)").matches) {
      window.setTimeout(() => inputRef.current?.focus(), 250);
    }
  };

  const openCard = () => {
    setCardLoaded(true);
    setCardMode(true);
  };

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) return;
    push({ who: "me", text: q });
    const t = findTopic(q);
    if (t) reply(t.text, t.actions);
    else
      reply("Sorry, I don't have an answer for that yet 🙏\nOur team will reply personally:", [
        wa(q, "Send this question on WhatsApp →"),
      ]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
    setInput("");
  };

  // Keep the newest message in view.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages]);

  // Escape closes; #chat / #card deep links open on load.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const hash = window.location.hash;
    let timer: number | undefined;
    if (hash === "#chat" || hash === "#card") {
      timer = window.setTimeout(() => {
        toggle(true);
        if (hash === "#card") openCard();
      }, 300);
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
    // Runs once on mount; toggle/openCard only touch state setters and refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderAction = (a: Action, i: number): ReactNode => {
    const cls =
      "inline-block font-semibold text-royal-600 underline decoration-royal-600/30 underline-offset-2 hover:text-navy-900";
    if (a.kind === "card")
      return (
        <button
          key={i}
          type="button"
          onClick={openCard}
          className="mt-1 rounded-full bg-brand-yellow px-3.5 py-1.5 text-sm font-bold text-navy-950 hover:brightness-95"
        >
          {a.label}
        </button>
      );
    if (a.kind === "link")
      return (
        <Link key={i} href={a.href} onClick={() => setOpen(false)} className={cls}>
          {a.label}
        </Link>
      );
    const external = a.href.startsWith("http");
    return (
      <a
        key={i}
        href={a.href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {a.label}
      </a>
    );
  };

  return (
    <div className="chatbot">
      {/* Launcher */}
      <button
        type="button"
        onClick={() => toggle(!open)}
        aria-label={open ? "Close chat" : "Chat with Yojit Enterprises"}
        aria-expanded={open}
        aria-controls="yj-chat-panel"
        className={cn(
          "fixed left-4 z-40 grid size-14 place-items-center rounded-full border-[3px] border-brand-yellow bg-navy-900 text-white",
          "bottom-[calc(4.75rem+env(safe-area-inset-bottom))] lg:bottom-6 lg:left-6",
          "shadow-[0_10px_26px_rgb(1_34_69/0.45)] transition-transform hover:scale-105",
          !open && !seen && "chat-bounce",
        )}
      >
        {open ? <X className="size-6" aria-hidden="true" /> : <MessageSquareText className="size-6" aria-hidden="true" />}
        {!open ? (
          <span className="absolute -top-0.5 -right-0.5 size-3.5 rounded-full border-2 border-white bg-[#25d366]" />
        ) : null}
      </button>

      {/* One-time hint bubble */}
      {!open && !seen ? (
        <div
          aria-hidden="true"
          className="chat-tip pointer-events-none fixed left-[5.25rem] z-40 rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-sm font-semibold whitespace-nowrap text-navy-900 shadow-[0_8px_22px_rgb(0_0_0/0.15)] bottom-[calc(5.75rem+env(safe-area-inset-bottom))] lg:bottom-10 lg:left-[5.75rem]"
        >
          Hi 👋 Need help?
        </div>
      ) : null}

      {/* Panel */}
      <section
        id="yj-chat-panel"
        role="dialog"
        aria-label="Chat with Yojit Enterprises"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed z-40 flex flex-col overflow-hidden rounded-2xl bg-steel-50 shadow-[0_22px_60px_rgb(1_21_43/0.35)]",
          "origin-bottom-left transition-[opacity,transform] duration-200",
          "left-2 bottom-[calc(9.25rem+env(safe-area-inset-bottom))] lg:left-6 lg:bottom-24",
          cardMode
            ? "w-[calc(100vw-1rem)] h-[calc(100dvh-20rem)] sm:w-[460px] lg:h-[calc(100dvh-16rem)]"
            : "w-[min(370px,calc(100vw-1rem))] h-[min(540px,calc(100dvh-20rem))] lg:h-[min(560px,calc(100dvh-16rem))]",
          open ? "opacity-100" : "pointer-events-none translate-y-4 scale-[0.97] opacity-0",
        )}
      >
        <header className="flex items-center gap-2.5 bg-navy-900 px-3.5 py-3 text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath("/images/logo/yojit-enterprises-logo-sm.webp")}
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-full bg-white"
          />
          <span className="min-w-0">
            <b className="block truncate font-heading text-base leading-tight">
              {cardMode ? "Greeting card maker" : "Yojit Assistant"}
            </b>
            <small className="text-xs text-[#8fe0b0]">● Online · Quick help</small>
          </span>
          {cardMode ? (
            <button
              type="button"
              onClick={() => setCardMode(false)}
              className="ml-auto inline-flex items-center gap-1 rounded-full bg-white/12 px-3 py-1.5 text-sm font-bold hover:bg-white/20"
            >
              <ArrowLeft className="size-4" aria-hidden="true" /> Chat
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => toggle(false)}
            aria-label="Close chat"
            className={cn("rounded-md p-1.5 hover:bg-white/10", !cardMode && "ml-auto")}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div
          ref={logRef}
          aria-live="polite"
          className={cn("flex flex-1 flex-col gap-2 overflow-y-auto px-3 py-3.5", cardMode && "hidden")}
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "chat-msg max-w-[86%] rounded-2xl px-3.5 py-2 text-[0.92rem] leading-relaxed break-words whitespace-pre-line",
                m.who === "me"
                  ? "self-end rounded-br-sm bg-navy-900 text-white"
                  : "self-start rounded-bl-sm bg-white text-steel-900 shadow-sm",
              )}
            >
              {m.typing ? (
                <span className="chat-typing inline-flex gap-1" aria-label="Typing">
                  <i /> <i /> <i />
                </span>
              ) : (
                <>
                  {m.text}
                  {m.actions?.length ? (
                    <span className="mt-1.5 flex flex-col items-start gap-1 whitespace-normal">
                      {m.actions.map(renderAction)}
                    </span>
                  ) : null}
                </>
              )}
            </div>
          ))}
        </div>

        <div className={cn("flex flex-wrap gap-1.5 px-3 pb-2.5", cardMode && "hidden")}>
          {CHIPS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                push({ who: "me", text: t.chip! });
                reply(t.text, t.actions);
              }}
              className="rounded-full border border-steel-300 bg-white px-2.5 py-1 text-[0.82rem] font-semibold text-navy-900 hover:border-brand-yellow hover:bg-[#fffbea]"
            >
              {t.chip}
            </button>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className={cn("flex gap-2 border-t border-steel-200 bg-white p-2.5", cardMode && "hidden")}
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question…"
            aria-label="Message"
            maxLength={200}
            className="min-w-0 flex-1 rounded-full border border-steel-300 px-3.5 py-2 text-base outline-none focus:border-royal-500"
          />
          <button
            type="submit"
            aria-label="Send"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-yellow text-navy-950 hover:brightness-95"
          >
            <SendHorizontal className="size-5" aria-hidden="true" />
          </button>
        </form>

        {cardLoaded ? (
          <iframe
            title="Greeting card maker"
            src={withBasePath("/card.html?embed=1")}
            allow="web-share"
            className={cn("w-full flex-1 border-0 bg-[#01152b]", !cardMode && "hidden")}
          />
        ) : null}
      </section>
    </div>
  );
}
