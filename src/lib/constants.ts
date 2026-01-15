import type { SiteConfig } from "@/types";

// 사이트 설정
export const siteConfig: SiteConfig = {
  name: "노션 견적서 CMS",
  description: "노션에서 작성한 견적서를 클라이언트가 웹에서 조회하고 PDF로 다운로드할 수 있는 시스템",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  author: "개발자",
  keywords: ["견적서", "Notion CMS", "PDF 다운로드", "Next.js", "견적 관리"],
};

// 견적서 상태 레이블
export const QUOTE_STATUS_LABELS: Record<"active" | "expired", string> = {
  active: "발행됨",
  expired: "만료됨",
};

// 날짜 포맷
export const DATE_FORMAT = "yyyy년 MM월 dd일";

// 통화 포맷 (KRW)
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
  }).format(amount);
};

// 견적서 상태 확인
export const isQuoteExpired = (expiryDate: Date): boolean => {
  return new Date() > new Date(expiryDate);
};
