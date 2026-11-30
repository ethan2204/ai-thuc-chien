import { Code2, Layers, Rocket, ShieldCheck } from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Product & BA",
    subtitle: "Chốt bài toán & AC",
    description:
      "PM và BA chuẩn hóa PRD, User Story và bộ tiêu chí chấp nhận (AC) rõ ràng trước khi viết code.",
    icon: Layers,
    accent: "text-teal-600 bg-teal-50 border-teal-200",
  },
  {
    step: "02",
    title: "Contract-First",
    subtitle: "Khóa Schema & API",
    description:
      "Định nghĩa TypeScript + Zod schema làm hợp đồng duy nhất giữa Frontend và Backend API.",
    icon: Code2,
    accent: "text-blue-600 bg-blue-50 border-blue-200",
  },
  {
    step: "03",
    title: "FE & BE Song song",
    subtitle: "Triển khai độc lập",
    description:
      "Backend cung cấp REST API chuẩn hóa; Frontend dựng UI responsive hiện đại trên nền Next.js.",
    icon: Rocket,
    accent: "text-violet-600 bg-violet-50 border-violet-200",
  },
  {
    step: "04",
    title: "QA & Bàn giao",
    subtitle: "Test-First & E2E",
    description:
      "Kiểm thử tự động Unit, Integration, Typecheck và E2E trước khi nghiệm thu và bàn giao.",
    icon: ShieldCheck,
    accent: "text-amber-700 bg-amber-50 border-amber-200",
  },
] as const;

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="border-b border-slate-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Phương pháp làm việc
          </p>
          <h2
            id="workflow-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Quy trình thực chiến 4 bước
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Mỗi thành viên đảm nhận một mắt xích rõ ràng, phối hợp nhịp nhàng từ
            giai đoạn phân tích đến vận hành thực tế.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-slate-300 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${item.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    STEP {item.step}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-teal-700">
                  {item.subtitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
