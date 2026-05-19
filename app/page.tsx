import { ArrowUpRight, LogOut, Megaphone, Package, Tag } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { logout } from "./actions";

type Tool = {
  name: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const tools: Tool[] = [
  {
    name: "Marketing OS",
    description: "Plan campaigns, track progress, and manage influencers.",
    href: "https://marketing.knc.company/",
    icon: Megaphone,
  },
  {
    name: "Discount Management",
    description: "Create, manage, and track promo codes and pricing rules.",
    href: "https://bda.knc.company/",
    icon: Tag,
  },
  {
    name: "Chocolate Box Procurement",
    description: "Manage supplier orders, inventory, and procurement flow.",
    href: "https://chocobox.knc.company/",
    icon: Package,
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-zinc-200">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <Wordmark />
          <form action={logout}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.75} />
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-20 sm:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600">
            <span className="size-1.5 rounded-full bg-[#FACC15]" />
            KNC Internal
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            Internal tools,
            <br />
            all in one place.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">
            Quick access to KNC&apos;s operating systems for marketing,
            discounts, and chocolate box procurement.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>
      </main>

      <footer className="border-t border-zinc-200 py-8">
        <div className="mx-auto w-full max-w-6xl px-6 text-sm text-zinc-500">
          © {new Date().getFullYear()} KNC. Internal use only.
        </div>
      </footer>
    </div>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  return (
    <a
      href={tool.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_10px_28px_-14px_rgba(0,0,0,0.12)]"
    >
      <div className="flex items-center justify-between">
        <div className="grid size-11 place-items-center rounded-xl bg-zinc-100 text-zinc-950 transition-colors group-hover:bg-[#FACC15]">
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <ArrowUpRight
          className="h-5 w-5 text-zinc-400 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-950"
          strokeWidth={1.75}
        />
      </div>
      <h3 className="mt-6 text-lg font-semibold tracking-tight text-zinc-950">
        {tool.name}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
        {tool.description}
      </p>
    </a>
  );
}
