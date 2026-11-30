"use client";

import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Check,
  Copy,
  FolderGit2,
  Github,
  Globe,
  Linkedin,
  Mail,
  X,
} from "lucide-react";
import { Member } from "@/lib/members/schema";

const ROLE_HEADER_ACCENT: Record<Member["role"], string> = {
  PM: "from-teal-500/15 via-emerald-500/5 to-transparent border-teal-200/60",
  BA: "from-blue-500/15 via-cyan-500/5 to-transparent border-blue-200/60",
  FE: "from-violet-500/15 via-fuchsia-500/5 to-transparent border-violet-200/60",
  BE: "from-amber-500/15 via-orange-500/5 to-transparent border-amber-200/60",
};

interface MemberDetailModalProps {
  member: Member | null;
  onClose: () => void;
}

export function MemberDetailModal({ member, onClose }: MemberDetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!member) return;

    setCopied(false);
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [member, onClose]);

  if (!member) {
    return null;
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(member.contacts.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="animate-modal-enter relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div
          className={`relative border-b bg-gradient-to-br p-6 sm:p-8 ${
            ROLE_HEADER_ACCENT[member.role]
          }`}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết thành viên"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex flex-col gap-4 pr-12 sm:flex-row sm:items-center">
            <img
              src={member.avatarUrl}
              alt={`Ảnh đại diện của ${member.name}`}
              width={80}
              height={80}
              className="h-20 w-20 rounded-2xl border border-white bg-white object-cover shadow-sm"
            />
            <div>
              <span className="inline-flex rounded-md bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white">
                {member.role}
              </span>
              <h2
                id="member-modal-title"
                className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900"
              >
                {member.name}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {member.shortBio}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-slate-200/80 bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <section>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Briefcase className="h-4 w-4 text-teal-600" aria-hidden="true" />
              <span>Kinh nghiệm làm việc</span>
            </h3>
            <div className="mt-4 space-y-4 border-l-2 border-slate-200 pl-4">
              {member.experience.map((exp, index) => (
                <div
                  key={`${exp.title}-${index}`}
                  className="relative rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] top-5 h-3 w-3 rounded-full border-2 border-white bg-teal-500"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-slate-900">{exp.title}</p>
                    <span className="rounded-md bg-white px-2 py-0.5 text-xs font-medium text-slate-500 border border-slate-200">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-teal-700">
                    {exp.organization}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <FolderGit2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
              <span>Dự án tiêu biểu</span>
            </h3>
            <div className="mt-3 space-y-3">
              {member.featuredProjects.map((project, index) => (
                <div
                  key={`${project.name}-${index}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                >
                  <p className="font-semibold text-slate-900">{project.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7 border-t border-slate-200 pt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Liên hệ trực tiếp
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${member.contacts.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{member.contacts.email}</span>
              </a>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                aria-label="Sao chép email"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-teal-600" aria-hidden="true" />
                    <span className="text-teal-700">Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Sao chép email</span>
                  </>
                )}
              </button>

              {member.contacts.linkedin && (
                <a
                  href={member.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}

              {member.contacts.github && (
                <a
                  href={member.contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}

              {member.contacts.portfolio && (
                <a
                  href={member.contacts.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>Portfolio</span>
                </a>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
