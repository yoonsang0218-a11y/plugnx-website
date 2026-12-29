// 개인정보처리방침·이용약관·문의 폼 동의 문구가 함께 쓰는 값. 여기 한 곳만 고친다.
export const COMPANY = {
  legalName: "주식회사 플러그앤엑스",
  brand: "PLUGnx",
  tel: "02-2632-7774",
  email: "syndrome102@bonanza-plug.co.kr",
  // 별도 지정이 없으면 대표자가 개인정보 보호책임자가 된다(개인정보 보호법 시행령 제32조 제2항 제2호 가목).
  privacyOfficer: { name: "이원형", title: "대표이사" },
} as const;

export const INQUIRY_RETENTION = "문의 처리 완료일부터 1년";

// 실제 공개하는 날로 맞춘다.
export const LEGAL_EFFECTIVE_DATE = "2026년 12월 29일";
