import { Mail, Terminal } from "lucide-react";

export function Navbar() {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="inline-flex items-center gap-2.5 text-sm font-bold tracking-tight text-white transition hover:text-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 text-slate-950 shadow-sm shadow-teal-500/30">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>AI Thực Chiến</span>
        </a>

        <div className="hidden items-center gap-6 text-sm font-medium text-slate-300 sm:flex">
          <a
            href="#overview"
            className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400"
          >
            Tổng quan
          </a>
          <a
            href="#workflow"
            className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400"
          >
            Quy trình
          </a>
          <a
            href="#team-members"
            className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400"
          >
            Đội ngũ
          </a>
          <a
            href="#contact"
            className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400"
          >
            Liên hệ
          </a>
        </div>

        <a
          href="mailto:legiahuya1.c3hn2021@gmail.com"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-teal-400/30 bg-teal-500/10 px-3.5 py-2 text-xs font-semibold text-teal-300 transition hover:border-teal-400/60 hover:bg-teal-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 sm:text-sm"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Hợp tác</span>
        </a>
      </div>
    </nav>
  );
}
