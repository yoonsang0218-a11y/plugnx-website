import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { COMPANY } from "@/lib/company";

// 참고용 초안이며 법률 자문이 아니다. 공개 전 변호사 검토가 필요하다.
// 회원가입·결제가 없는 회사소개 홈페이지용이다. 둘 중 하나라도 생기면 다시 써야 한다.

export const metadata: Metadata = {
  title: "이용약관",
  description: `${COMPANY.legalName} 홈페이지의 이용약관입니다.`,
};

export default function TermsPage() {
  return (
    <LegalPage
      title="이용약관"
      intro={
        <p>
          이 약관은 {COMPANY.legalName}(이하 “회사”)가 운영하는 홈페이지의 이용 조건을 정합니다. 회사의
          인증 서비스를 이용하는 조건은 이용기관과 맺는 별도 계약에 따릅니다.
        </p>
      }
    >
      <LegalSection title="제1조 (홈페이지의 내용)">
        <p>
          회사는 홈페이지에서 회사와 서비스에 관한 정보, 문의 접수 기능을 무료로 제공합니다. 회원가입과
          결제 기능은 없습니다.
        </p>
      </LegalSection>

      <LegalSection title="제2조 (약관의 게시와 변경)">
        <ol>
          <li>회사는 이용자가 쉽게 볼 수 있도록 이 약관을 홈페이지에 게시합니다.</li>
          <li>
            약관을 바꿀 때는 시행일 7일 전부터, 이용자에게 불리한 변경은 30일 전부터 홈페이지에
            알립니다.
          </li>
        </ol>
      </LegalSection>

      <LegalSection title="제3조 (문의 접수)">
        <ol>
          <li>이용자는 문의할 때 사실에 맞는 정보를 입력해야 합니다.</li>
          <li>문의를 접수한 것만으로 서비스 이용 계약이 맺어지지는 않습니다.</li>
        </ol>
      </LegalSection>

      <LegalSection title="제4조 (이용자의 의무)">
        <p>이용자는 다음 행위를 해서는 안 됩니다.</p>
        <ul>
          <li>다른 사람의 정보를 허락 없이 입력하는 행위</li>
          <li>홈페이지에 부정하게 접근하거나 정상적인 운영을 방해하는 행위</li>
          <li>광고성 정보나 악성 프로그램을 보내는 행위</li>
          <li>그 밖에 법령을 위반하는 행위</li>
        </ul>
      </LegalSection>

      <LegalSection title="제5조 (저작권과 상표)">
        <p>
          회사가 만든 글, 이미지, 디자인의 저작권은 회사에 있으며, 법령이 허용하는 경우를 제외하고 회사의
          동의 없이 복제하거나 배포할 수 없습니다. 홈페이지에 표시된 다른 회사의 상표와 로고에 대한 권리는
          각 권리자에게 있습니다.
        </p>
      </LegalSection>

      <LegalSection title="제6조 (홈페이지의 변경과 중단)">
        <p>
          회사는 점검, 장애, 운영상 필요에 따라 홈페이지의 내용을 바꾸거나 제공을 멈출 수 있습니다. 미리
          알 수 있는 중단은 홈페이지에 알립니다.
        </p>
      </LegalSection>

      <LegalSection title="제7조 (책임의 범위)">
        <p>
          홈페이지의 정보는 일반적인 안내를 위한 것입니다. 회사는 천재지변이나 이용자의 잘못으로 생긴 손해에
          책임을 지지 않습니다. 다만 회사의 고의 또는 과실로 생긴 손해에 대해서는 관련 법령에 따라 책임을
          집니다.
        </p>
      </LegalSection>

      <LegalSection title="제8조 (개인정보 보호)">
        <p>
          문의 과정에서 받는 개인정보는 <Link href="/privacy">개인정보처리방침</Link>에 따라 처리합니다.
        </p>
      </LegalSection>

      <LegalSection title="제9조 (준거법과 분쟁 해결)">
        <p>
          이 약관에는 대한민국 법을 적용하며, 분쟁이 생기면 「민사소송법」에 따른 관할 법원에서 해결합니다.
        </p>
      </LegalSection>

      <LegalSection title="문의처">
        <p>
          {COMPANY.legalName} · {COMPANY.tel} · {COMPANY.email}
        </p>
      </LegalSection>
    </LegalPage>
  );
}
