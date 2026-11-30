import { ArrowDown, Mail, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <header className="relative overflow-hidden bg-slate-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(20,184,166,0.22),_transparent_45%),radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.18),_transparent_45%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3.5 py-1.5 text-xs font-medium text-teal-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Product · Analysis · Frontend · Backend</span>
        </div>

        <h1 className="mt-6 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
          AI Thực Chiến Team
        </h1>

        <p className="mt-3 text-lg font-medium text-teal-300 sm:text-xl">
          Xây dựng sản phẩm tinh gọn, chuẩn mực từ bài toán đến vận hành thực tế.
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          Đội ngũ 4 vai trò cốt lõi (<strong>PM</strong>, <strong>BA</strong>,{" "}
          <strong>FE</strong>, <strong>BE</strong>) phối hợp theo quy trình
          contract-first và kiểm thử tự động, sẵn sàng đồng hành cùng đối tác và
          khách hàng từ giai đoạn ý tưởng đến khi bàn giao MVP.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#team-members"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition hover:bg-teal-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            <span>Xem đội ngũ (4 thành viên)</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="mailto:legiahuya1.c3hn2021@gmail.com"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Liên hệ hợp tác</span>
          </a>
        </div>
      </div>
    </header>
  );
}
