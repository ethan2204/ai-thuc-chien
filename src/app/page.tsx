import { HeroSection } from "@/components/HeroSection";
import { TeamSection } from "@/components/TeamSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <HeroSection />
      <main className="flex-1">
        <TeamSection />
      </main>
      <footer
        id="contact"
        className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-600"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-medium text-slate-800">
            AI Thực Chiến Team — Profile Website Giới Thiệu Team
          </p>
          <p className="mt-1">
            Liên hệ hợp tác:{" "}
            <a
              href="mailto:legiahuya1.c3hn2021@gmail.com"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-800"
            >
              legiahuya1.c3hn2021@gmail.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
