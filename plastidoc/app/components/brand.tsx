import { Clover } from "lucide-react";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${light ? "text-white" : "text-primary-dark"}`}>
      <span className={`flex size-10 items-center justify-center rounded-xl ${light ? "bg-white/12 text-white" : "bg-brand text-white"}`}>
        <Clover size={25} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="text-[23px] font-semibold tracking-[-0.8px]">Plasti<span className={light ? "text-white/70" : "text-brand"}>Doc</span></span>
    </span>
  );
}
