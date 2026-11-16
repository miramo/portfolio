import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PrintButton } from "@/components/ui/print-button";
import { aboutCraftTags, aboutSectionContent, aboutStack } from "@/data/about";
import { EMAIL, GITHUB_URL, LINKEDIN_PROFILE_URL, LINKEDIN_URL } from "@/data/constants";
import { experiences } from "@/data/experience";
import { education, fullName, languages, otherCredentials, profile } from "@/data/profile";
import { withYears } from "@/lib/seniority";
import { timeline, withPeriod } from "@/packages/cv";

export const metadata: Metadata = {
  title: `Résumé — ${fullName}`,
  description: withYears(`${profile.role} · {years}+ years · ${profile.city}`),
  robots: { index: false },
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-[10px] font-mono text-amber-700 tracking-[0.2em] uppercase mb-2.5">
      <span className="w-2 h-px bg-amber-400 shrink-0" />
      {children}
      <span className="flex-1 h-px bg-gray-100 shrink-0" />
    </h2>
  );
}

function LabelledValue({ name, level }: { name: string; level: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-[11px] text-gray-700">{name}</span>
      <span className="text-[9px] font-mono bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
        {level}
      </span>
    </div>
  );
}

export default function CVPage() {
  const githubHandle = GITHUB_URL.replace("https://", "");
  const linkedinHandle = new URL(LINKEDIN_PROFILE_URL).pathname.slice(1);

  return (
    <>
      <style>{`
        @page { size: A4; margin: 16mm 20mm; }
        @media print {
          html { color-scheme: light !important; }
          html, body { background: white !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        }
      `}</style>

      <div className="print:hidden fixed top-4 right-4 z-50 flex gap-2">
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="sr-only sm:not-sr-only">Portfolio</span>
        </Link>
        <PrintButton />
      </div>

      <div className="bg-white text-gray-900 min-h-screen print:min-h-0 font-sans">
        <div
          data-testid="cv-sheet"
          className="max-w-[210mm] mx-auto px-4 sm:px-10 pb-10 pt-20 print:pt-1 print:pb-0 print:pl-0 print:pr-4 print:w-[170mm] print:max-w-none"
        >
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_176px] print:grid-cols-[1fr_176px] gap-8">
            <header className="flex items-start gap-4 sm:block print:block sm:col-start-1 sm:row-start-1 print:col-start-1 print:row-start-1">
              <div className="flex-1 border-l-[3px] border-amber-400 pl-4 min-w-0">
                <h1 className="text-[1.9rem] sm:text-[2.5rem] print:text-[2.5rem] font-bold tracking-tight leading-none mb-1.5">
                  <span className="text-amber-600">{profile.firstName}</span>{" "}
                  <span className="text-gray-900">{profile.lastName}</span>
                </h1>
                <p className="text-[10px] sm:text-[11px] print:text-[11px] font-mono text-gray-500 uppercase tracking-[0.06em] mb-3 sm:whitespace-nowrap print:whitespace-nowrap">
                  {profile.role}
                  <span className="hidden sm:inline print:inline"> · </span>
                  <span className="block sm:inline print:inline">
                    {profile.city}, {profile.country}
                  </span>
                </p>
                <div className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center print:flex-row print:flex-wrap print:items-center gap-x-3 print:gap-x-2 sm:gap-y-1 print:gap-y-1 text-[10px] sm:text-[11px] print:text-[10px] font-mono text-gray-500">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex min-h-6 items-center sm:min-h-0 print:min-h-0 hover:text-amber-500 transition-colors print:no-underline"
                  >
                    {EMAIL}
                  </a>
                  <span className="hidden sm:inline print:inline text-amber-300">·</span>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-6 items-center sm:min-h-0 print:min-h-0 hover:text-amber-500 transition-colors print:no-underline"
                  >
                    {linkedinHandle}
                  </a>
                  <span className="hidden sm:inline print:inline text-amber-300">·</span>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-6 items-center sm:min-h-0 print:min-h-0 hover:text-amber-500 transition-colors print:no-underline"
                  >
                    {githubHandle}
                  </a>
                </div>
              </div>
              <Image
                src="/avatar.webp"
                alt={fullName}
                width={56}
                height={56}
                className="sm:hidden print:hidden rounded-full object-cover ring-2 ring-amber-300 ring-offset-2 shrink-0 w-14 h-14"
              />
            </header>

            <div className="hidden sm:flex print:flex justify-center items-start sm:col-start-2 sm:row-start-1 print:col-start-2 print:row-start-1">
              <Image
                src="/avatar.webp"
                alt={fullName}
                width={84}
                height={84}
                loading="eager"
                className="rounded-full object-cover ring-2 ring-amber-300 ring-offset-2 w-21 h-21 print:ring-offset-0"
              />
            </div>

            <main className="order-2 sm:order-0 print:order-0 sm:col-start-1 sm:row-start-2 print:col-start-1 print:row-start-2">
              <SectionTitle>Experience</SectionTitle>
              <div>
                {timeline(experiences).map((exp, i) => (
                  <article
                    key={exp.company}
                    className={`break-inside-avoid${i > 0 ? " pt-4 mt-4 border-t border-amber-100/70" : ""}`}
                  >
                    <div className="flex justify-between items-baseline mb-0.5">
                      <span className="font-semibold text-sm text-gray-900 flex items-center gap-1.5">
                        {exp.featured && (
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        )}
                        {exp.company}
                      </span>
                      <span className="text-[11px] text-gray-500 font-mono ml-2 shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-xs text-gray-500 italic">{exp.role}</span>
                      <span className="text-[11px] text-gray-500 ml-2 shrink-0">
                        {exp.location}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-1.5">
                      {exp.description}
                    </p>
                    {exp.achievements && (
                      <ul className="space-y-0.5 mb-2">
                        {exp.achievements.map((a) => (
                          <li
                            key={a}
                            className="text-[11px] text-gray-600 leading-relaxed flex gap-2"
                          >
                            <span className="text-amber-400 shrink-0 select-none">▸</span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex flex-wrap gap-1">
                      {exp.tags.map((t) => (
                        <span
                          key={t}
                          className={
                            exp.featured
                              ? "text-[9px] font-mono border rounded px-1.5 py-0.5 bg-amber-50 border-amber-200 text-amber-700"
                              : "text-[9px] font-mono text-gray-500 border border-gray-200 rounded px-1.5 py-0.5"
                          }
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </main>

            <aside className="order-1 sm:order-0 print:order-0 sm:col-start-2 sm:row-start-2 print:col-start-2 print:row-start-2 space-y-5 border-t sm:border-t-0 print:border-t-0 border-amber-100 pt-6 sm:pt-0 print:pt-0 sm:border-l-2 print:border-l-2 sm:pl-6 print:pl-6">
              <section>
                <SectionTitle>Summary</SectionTitle>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  {withYears(aboutSectionContent.whoIAmParagraph1)}
                </p>
              </section>

              <section>
                <SectionTitle>Stack</SectionTitle>
                <div className="flex flex-wrap gap-1">
                  {aboutStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-mono text-gray-500 border border-gray-200 rounded px-1.5 py-0.5 bg-gray-50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <SectionTitle>Practices</SectionTitle>
                <div className="flex flex-wrap gap-1">
                  {aboutCraftTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono text-gray-500 border border-gray-200 rounded px-1.5 py-0.5 bg-gray-50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <SectionTitle>Education</SectionTitle>
                <div className="space-y-2">
                  {education.map(withPeriod).map(({ school, city, degree, note, period }) => (
                    <div key={school}>
                      {degree ? (
                        <>
                          <p className="text-xs font-semibold text-gray-800">{school}</p>
                          <p lang={degree.lang} className="text-[10px] text-gray-500 leading-snug">
                            {degree.title}
                          </p>
                        </>
                      ) : (
                        <p className="text-[10px] text-gray-600">
                          {city ? `${school} · ${city}` : school}
                        </p>
                      )}
                      <p className="text-[10px] font-mono text-gray-500 mt-0.5">
                        {note ? `${period} · ${note}` : period}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <SectionTitle>Languages</SectionTitle>
                <div className="space-y-1">
                  {languages.map((language) => (
                    <LabelledValue key={language.name} {...language} />
                  ))}
                </div>
              </section>

              <section>
                <SectionTitle>Misc</SectionTitle>
                {otherCredentials.map((credential) => (
                  <LabelledValue key={credential.name} {...credential} />
                ))}
              </section>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
