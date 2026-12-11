import type { ReactNode } from "react";

type LinkCardProps = {
  title: string;
  url: string;
  icon?: ReactNode;
};

export default function LinkCard({ title, url, icon }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-white/70 bg-white/45 px-6 py-4 text-[15px] font-semibold shadow-[0_6px_24px_-10px_rgb(160_90_55/0.3)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_10px_28px_-10px_rgb(160_90_55/0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c98a68] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {icon}
      {title}
    </a>
  );
}
