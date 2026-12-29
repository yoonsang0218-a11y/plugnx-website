import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalTable } from "@/components/LegalPage";
import { COMPANY, INQUIRY_RETENTION } from "@/lib/company";

// 참고용 초안이며 법률 자문이 아니다. 공개 전 변호사 검토가 필요하다.
// 근거: 개인정보 보호법 제30조 제1항, 같은 법 시행령 제31조 제1항 (2026-12-29 국가법령정보센터 확인)

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: `${COMPANY.legalName} 홈페이지의 개인정보처리방침입니다.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="개인정보처리방침"
      intro={
        <p>
          {COMPANY.legalName}(이하 “회사”)는 「개인정보 보호법」 제30조에 따라 홈페이지 문의 과정에서
          처리하는 개인정보의 내용과 이용자의 권리를 다음과 같이 안내합니다. 이 방침은 회사 홈페이지에
          적용되며, 회사가 제공하는 인증 서비스의 개인정보 처리는 해당 서비스에서 따로 안내합니다.
        </p>
      }
    >
      <LegalSection title="1. 처리 목적, 항목, 보유 기간">
        <LegalTable
          rows={[
            ["처리 목적", "문의 내용 확인, 답변과 상담, 문의 이력 관리"],
            ["필수 항목", "이름, 회사, 이메일, 문의 유형, 문의 내용"],
            ["선택 항목", "연락처, 예상 예산"],
            ["자동 수집 항목", "문의를 보낼 때의 접속 IP 주소, 브라우저 정보, 접속 경로"],
            ["처리 근거", "정보주체의 동의 (개인정보 보호법 제15조 제1항 제1호)"],
            ["보유 기간", INQUIRY_RETENTION],
          ]}
        />
      </LegalSection>

      <LegalSection title="2. 제3자 제공">
        <p>
          회사는 문의로 받은 개인정보를 제3자에게 제공하지 않습니다. 법률에 특별한 규정이 있는 경우에는
          그 규정에 따릅니다.
        </p>
      </LegalSection>

      <LegalSection title="3. 처리 위탁과 국외 이전">
        <p>
          회사는 홈페이지 운영과 문의 접수를 아래 업체에 맡기고 있으며, 이 과정에서 개인정보가 국외로
          이전됩니다.
        </p>
        <LegalTable
          rows={[
            [
              "이전받는 자와 업무",
              <ul key="processors" className="!mt-0">
                <li>Netlify, Inc. (privacy@netlify.com): 홈페이지 호스팅, 문의 접수와 보관</li>
                <li>Google LLC (googlekrsupport@google.com): 문의 알림과 답변에 쓰는 회사 이메일</li>
              </ul>,
            ],
            ["이전 항목", "제1항의 필수·선택·자동 수집 항목"],
            ["이전 국가", "미국"],
            ["이전 시기와 방법", "문의를 제출하거나 이메일로 답변할 때 암호화된 통신으로 전송"],
            ["보유 기간", INQUIRY_RETENTION],
            ["이전 근거", "정보주체의 별도 동의 (개인정보 보호법 제28조의8 제1항 제1호)"],
            [
              "거부 방법과 효과",
              `국외 이전에 동의하지 않을 수 있습니다. 이 경우 홈페이지 문의 폼은 이용할 수 없으며, 전화(${COMPANY.tel})로 문의할 수 있습니다.`,
            ],
          ]}
        />
      </LegalSection>

      <LegalSection title="4. 파기 절차와 방법">
        <p>
          보유 기간이 지나거나 처리 목적을 달성한 개인정보는 지체 없이 파기합니다. 전자 파일은 복구할 수
          없도록 삭제하고, 종이 문서는 분쇄하거나 소각합니다.
        </p>
      </LegalSection>

      <LegalSection title="5. 정보주체의 권리와 행사 방법">
        <p>
          정보주체는 언제든지 자신의 개인정보에 대해 열람, 정정, 삭제, 처리 정지, 동의 철회를 요구할 수
          있습니다. 아래 연락처로 요청하시면 본인 확인 후 처리합니다. 법정대리인이나 위임받은 사람을 통해
          요청할 수도 있으며, 이 경우 위임장이 필요합니다.
        </p>
        <p>이 홈페이지의 문의는 기업 고객을 위한 것으로, 만 14세 미만 아동의 개인정보를 받지 않습니다.</p>
      </LegalSection>

      <LegalSection title="6. 안전성 확보 조치">
        <ul>
          <li>개인정보에 접근할 수 있는 담당자를 최소한으로 제한합니다.</li>
          <li>문의 내용은 암호화된 통신(HTTPS)으로 전송합니다.</li>
        </ul>
      </LegalSection>

      <LegalSection title="7. 자동 수집 장치">
        <p>
          회사는 방문 분석이나 광고 목적의 쿠키를 사용하지 않습니다. 다만 문의 페이지에 표시되는 Google
          지도에서 Google이 쿠키를 사용할 수 있습니다. 브라우저 설정에서 쿠키 저장을 거부할 수 있으며,
          거부해도 홈페이지 이용에는 지장이 없습니다.
        </p>
      </LegalSection>

      <LegalSection title="8. 개인정보 보호책임자">
        <LegalTable
          rows={[
            ["책임자", `${COMPANY.privacyOfficer.name} (${COMPANY.privacyOfficer.title})`],
            ["전화", <a key="tel" href="tel:+82-2-2632-7774">{COMPANY.tel}</a>],
            ["이메일", <a key="mail" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>],
          ]}
        />
      </LegalSection>

      <LegalSection title="9. 권익침해 구제 방법">
        <p>개인정보 침해에 대한 상담이나 분쟁 해결이 필요하면 아래 기관에 문의할 수 있습니다.</p>
        <ul>
          <li>개인정보 분쟁조정위원회: 1833-6972 (www.kopico.go.kr)</li>
          <li>개인정보침해 신고센터: 118 (privacy.kisa.or.kr)</li>
          <li>대검찰청: 1301 (www.spo.go.kr)</li>
          <li>경찰청: 182 (ecrm.police.go.kr)</li>
        </ul>
      </LegalSection>

      <LegalSection title="10. 방침의 변경">
        <p>이 방침을 바꾸면 변경 내용과 시행일을 홈페이지에 공개합니다.</p>
      </LegalSection>
    </LegalPage>
  );
}
