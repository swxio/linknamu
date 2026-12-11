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
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-900 hover:shadow-md active:translate-y-0 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-100"
    >
      {icon}
      {title}
    </a>
  );
}
