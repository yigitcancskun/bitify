import { ImageUp } from "lucide-react";

export function DemoAvatarPanel() {
  return (
    <section className="glass-panel rounded-[28px] p-5">
      <div className="mb-6 grid place-items-center">
        <ImageUp className="text-mint" size={58} strokeWidth={2.2} />
      </div>
      <p className="text-sm leading-6 text-slate-700">
        The original app asked for a front and a back body photo here and turned them into an avatar. This demo does not
        collect photos.
      </p>
    </section>
  );
}
