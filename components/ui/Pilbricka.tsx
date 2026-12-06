import { ArrowUpRight } from "lucide-react";

/*
  Rund pilbricka i hörnet på klickbara bildkort. Vrider sig och blir vit
  när kortet (group) pekas på.
*/
export default function Pilbricka({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white border border-white/25 transition-[background-color,color,transform] duration-300 ease-sands group-hover:bg-white group-hover:text-ink group-hover:rotate-45 ${className}`}
    >
      <ArrowUpRight size={20} />
    </span>
  );
}
