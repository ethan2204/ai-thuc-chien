"use client";

import { useEffect, useRef } from "react";
import { Briefcase, FolderGit2, Github, Globe, Linkedin, Mail, X } from "lucide-react";
import { Member } from "@/lib/members/schema";

interface MemberDetailModalProps {
  member: Member | null;
  onClose: () => void;
}

export function MemberDetailModal({ member, onClose }: MemberDetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!member) return;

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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết thành viên"
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col gap-4 pr-12 sm:flex-row sm:items-center">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện của ${member.name}`}
            width={80}
            height={80}
            className="h-20 w-20 rounded-2xl border border-slate-200 object-cover"
          />
          <div>
            <span className="inline-flex rounded-md bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white">
              {member.role}
            </span>
            <h2
              id="member-modal-title"
              className="mt-1.5 text-2xl font-bold text-slate-900"
            >
              {member.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{member.shortBio}</p>
          </div>
        </div>

        <section className="mt-6">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>Kinh nghiệm làm việc</span>
          </h3>
          <div className="mt-3 space-y-3">
            {member.experience.map((exp, index) => (
              <div
                key={`${exp.title}-${index}`}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-slate-900">{exp.title}</p>
                  <span className="text-xs font-medium text-slate-500">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs font-medium text-teal-700">
                  {exp.organization}
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500">
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            <span>Dự án tiêu biểu</span>
          </h3>
          <div className="mt-3 space-y-3">
            {member.featuredProjects.map((project, index) => (
              <div
                key={`${project.name}-${index}`}
                className="rounded-xl border border-slate-200 p-4"
              >
                <p className="font-semibold text-slate-900">{project.name}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {project.description}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 border-t border-slate-200 pt-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Liên hệ
          </h3>
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={`mailto:${member.contacts.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{member.contacts.email}</span>
            </a>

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
  );
}
