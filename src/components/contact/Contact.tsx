"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { COMPANY, INQUIRY_RETENTION } from "@/lib/company";

const BUDGET_OPTIONS = [
  "1천만원 이하",
  "1~3천만원",
  "3천만원~1억원",
  "1억원 이상",
  "미정",
];

const CATEGORY_OPTIONS = [
  "본인인증 연동",
  "전자서명 연동",
  "전자문서 연동",
  "통합 인증 API (툴킷)",
  "직업/건강 인증 (사전 문의)",
  "제휴 / 파트너십",
  "기타",
];

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    try {
      // Netlify Forms 접수. public/__forms.html 에 같은 필드가 등록돼 있어야 저장된다.
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(
          new FormData(form) as unknown as Record<string, string>
        ).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-2"
          >
            <h2 className="text-3xl font-bold text-[#1e3a5f] sm:text-4xl">
              연락처 정보
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              궁금한 점이 있으시면 아래 연락처로도 편하게 문의해 주세요.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a5f]/5 text-[#1e3a5f]">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-base font-semibold text-[#1e3a5f]">주소</div>
                  <div className="mt-1 text-base text-slate-600">
                    서울특별시 영등포구 양평로 12, 정오빌딩 6층
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a5f]/5 text-[#1e3a5f]">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-base font-semibold text-[#1e3a5f]">전화</div>
                  <a
                    href="tel:+82-2-2632-7774"
                    className="mt-1 block text-base text-slate-600 hover:text-[#3b82f6]"
                  >
                    02-2632-7774
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a5f]/5 text-[#1e3a5f]">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-base font-semibold text-[#1e3a5f]">이메일</div>
                  <a
                    href="mailto:syndrome102@bonanza-plug.co.kr"
                    className="mt-1 block text-base text-slate-600 hover:text-[#3b82f6]"
                  >
                    syndrome102@bonanza-plug.co.kr
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a5f]/5 text-[#1e3a5f]">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="text-base font-semibold text-[#1e3a5f]">
                    운영시간
                  </div>
                  <div className="mt-1 text-base text-slate-600">
                    월 – 금, 09:30 – 18:30 (공휴일 휴무)
                  </div>
                </div>
              </li>
            </ul>

            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
              <iframe
                title="PLUGnx 오피스 지도"
                src="https://maps.google.com/maps?q=%EC%98%81%EB%93%B1%ED%8F%AC%EA%B5%AC%20%EC%96%91%ED%8F%89%EB%A1%9C%2012&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form
              name="contact"
              method="POST"
              onSubmit={onSubmit}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-10"
            >
              <input type="hidden" name="form-name" value="contact" />
              <input
                type="hidden"
                name="subject"
                value="[PLUGnx 홈페이지] 새 문의 (%{submissionId})"
              />
              {/* 자동 등록 프로그램만 채우는 칸. 값이 있으면 Netlify가 버린다. */}
              <div hidden>
                <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
              </div>
              <h2 className="text-3xl font-bold text-[#1e3a5f] sm:text-4xl">
                프로젝트 문의
              </h2>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                모든 필드는 최대한 상세히 작성해 주시면 더 정확한 답변을 드릴 수
                있습니다.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="이름" required>
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="홍길동"
                    className="input"
                  />
                </Field>
                <Field label="회사" required>
                  <input
                    required
                    type="text"
                    name="company"
                    placeholder="회사명"
                    className="input"
                  />
                </Field>
                <Field label="이메일" required>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    className="input"
                  />
                </Field>
                <Field label="연락처">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="010-0000-0000"
                    className="input"
                  />
                </Field>
                <Field label="문의 유형" required>
                  <select required name="category" className="input" defaultValue="">
                    <option value="" disabled>
                      선택해 주세요
                    </option>
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                <Field label="예상 예산">
                  <select name="budget" className="input" defaultValue="">
                    <option value="" disabled>
                      선택해 주세요
                    </option>
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="mt-5">
                <Field label="문의 내용" required>
                  <textarea
                    required
                    name="message"
                    rows={6}
                    placeholder="프로젝트의 목적, 일정, 참고 사이트 등을 자유롭게 적어 주세요."
                    className="input resize-y"
                  />
                </Field>
              </div>

              <div className="mt-6 space-y-4">
                <Consent name="agree" label="개인정보 수집·이용에 동의합니다.">
                  <li>목적: 문의 확인과 답변, 문의 이력 관리</li>
                  <li>필수 항목: 이름, 회사, 이메일, 문의 유형, 문의 내용</li>
                  <li>선택 항목: 연락처, 예상 예산 (입력하지 않아도 됩니다)</li>
                  <li>자동 수집: 접속 IP 주소, 브라우저 정보, 접속 경로</li>
                  <li>보유 기간: {INQUIRY_RETENTION}</li>
                  <li>
                    동의하지 않을 수 있으며, 이 경우 문의 폼 대신 전화(
                    {COMPANY.tel})로 문의해 주세요.
                  </li>
                </Consent>
                <Consent
                  name="agree_overseas"
                  label="개인정보 국외 이전에 동의합니다."
                >
                  <li>
                    이전받는 자: Netlify, Inc. (privacy@netlify.com), Google LLC
                    (googlekrsupport@google.com)
                  </li>
                  <li>이전 국가: 미국</li>
                  <li>이전 항목: 위 필수·선택·자동 수집 항목</li>
                  <li>시기와 방법: 문의 제출·답변 시 암호화 통신으로 전송</li>
                  <li>목적과 기간: 문의 접수·보관, 이메일 알림·답변, {INQUIRY_RETENTION}</li>
                  <li>
                    동의하지 않을 수 있으며, 이 경우 문의 폼 대신 전화(
                    {COMPANY.tel})로 문의해 주세요.
                  </li>
                </Consent>
                <p className="text-sm text-slate-600">
                  자세한 내용은{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    className="font-semibold text-[#2563eb] underline"
                  >
                    개인정보처리방침
                  </Link>
                  에서 볼 수 있습니다.
                </p>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1e3a5f] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#3b82f6] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    전송 중…
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle2 size={16} />
                    전송 완료
                  </>
                ) : (
                  <>
                    <Send size={16} className="transition-transform group-hover:translate-x-0.5" />
                    문의 제출하기
                  </>
                )}
              </button>

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700"
                >
                  문의를 보내지 못했습니다. 입력한 내용은 그대로 있으니 잠시 후
                  다시 제출하거나 {COMPANY.tel}로 연락해 주세요.
                </p>
              )}

              {status === "success" && (
                <p role="status" className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  문의가 성공적으로 접수되었습니다. 1 영업일 이내 답변드리겠습니다.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
          background: #fff;
          padding: 0.75rem 1rem;
          font-size: 0.9rem;
          color: #0f172a;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
        }
      `}</style>
    </section>
  );
}

function Consent({
  name,
  label,
  children,
}: {
  name: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
      <label className="flex items-start gap-2 font-semibold text-[#1e3a5f]">
        <input
          required
          type="checkbox"
          name={name}
          value="동의"
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#3b82f6] focus:ring-[#3b82f6]"
        />
        <span>[필수] {label}</span>
      </label>
      <ul className="mt-2 list-disc space-y-1 pl-10 [word-break:keep-all]">
        {children}
      </ul>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#1e3a5f]">
        {label}
        {required && <span className="ml-1 text-rose-500">*</span>}
      </span>
      {children}
    </label>
  );
}
