import { Mail, Terminal } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { TeamSection } from "@/components/TeamSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <HeroSection />
      <main className="flex-1">
        <WorkflowSection />
        <TeamSection />
      </main>
      <footer
        id="contact"
        className="border-t border-slate-800 bg-slate-950 py-12 text-slate-300"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>AI Thực Chiến Team</span>
            </div>
            <p className="mt-2 text-xs text-slate-400 sm:text-sm">
              Profile Website Giới Thiệu Team — PM · BA · FE · BE
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Liên hệ hợp tác
            </span>
            <a
              href="mailto:legiahuya1.c3hn2021@gmail.com"
              className="inline-flex items-center gap-2 font-semibold text-teal-400 underline underline-offset-4 transition hover:text-teal-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>legiahuya1.c3hn2021@gmail.com</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
