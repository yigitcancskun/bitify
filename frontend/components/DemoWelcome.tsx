import { ArrowRight, Info } from "lucide-react";

export function DemoWelcome({ onBrowse, loading }: { onBrowse: () => void; loading: boolean }) {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-8 text-slate-900">
      <section className="glass-panel grid w-full max-w-xl justify-items-center gap-5 rounded-[32px] p-8 text-center">
        <img src="/bitify.png" alt="Bitify" className="h-auto w-36 object-contain" />
        <div className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-amber-100 text-slate-800">
          <Info size={22} />
        </div>
        <h1 className="text-3xl">This project is no longer developed</h1>
        <p className="leading-7 text-slate-700">
          Bitify was a hackathon project and it will not be continued. Its services are switched off, so there is no
          sign-up or login. You can only browse the site, with sample data.
        </p>
        <button
          type="button"
          onClick={onBrowse}
          disabled={loading}
          className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-violet font-bold text-white shadow-glow transition hover:scale-[1.01] disabled:opacity-60"
        >
          Browse the site
          <ArrowRight size={18} />
        </button>
      </section>
    </main>
  );
}
