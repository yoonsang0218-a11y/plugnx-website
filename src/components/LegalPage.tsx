import type { ReactNode } from "react";
import { LEGAL_EFFECTIVE_DATE } from "@/lib/company";

export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <article className="mx-auto max-w-3xl text-base leading-relaxed text-slate-700 [word-break:keep-all] [overflow-wrap:anywhere]">
          <h1 className="text-3xl font-bold text-[#1e3a5f] sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-slate-500">시행일: {LEGAL_EFFECTIVE_DATE}</p>
          <div className="mt-6">{intro}</div>
          {children}
        </article>
      </div>
    </section>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10 [&_a]:text-[#2563eb] [&_a]:underline [&_li]:mt-1.5 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
      <h2 className="text-xl font-bold text-[#1e3a5f]">{title}</h2>
      {children}
    </section>
  );
}

export function LegalTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <table className="mt-4 w-full border-collapse text-sm">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label} className="border-y border-slate-200 align-top">
            <th scope="row" className="w-32 bg-slate-50 px-3 py-3 text-left font-semibold text-[#1e3a5f] sm:w-44">
              {label}
            </th>
            <td className="px-3 py-3">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
