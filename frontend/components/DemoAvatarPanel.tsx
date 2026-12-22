import { ImageUp, Wand2 } from "lucide-react";

export function DemoAvatarPanel({ done, onShow }: { done: boolean; onShow: () => void }) {
  return (
    <section className="glass-panel rounded-[28px] p-5">
      <div className="mb-6 grid place-items-center">
        <ImageUp className="text-mint" size={58} strokeWidth={2.2} />
      </div>
      <p className="text-sm leading-6 text-slate-700">
        The original app asked for a front and a back body photo here and turned them into an avatar. This demo does not
        collect photos.
      </p>
      <button
        type="button"
        onClick={onShow}
        disabled={done}
        className="mt-4 inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-violet font-bold text-white shadow-glow transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Wand2 size={18} />
        {done ? "Sample avatar created" : "Create sample avatar"}
      </button>
    </section>
  );
}
