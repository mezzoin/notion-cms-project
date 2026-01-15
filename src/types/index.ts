// 견적서 상태
export type QuoteStatus = "active" | "expired";

// 견적 항목 타입
export interface QuoteItem {
  id: string;
  itemName: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  amount: number;
  quoteId: string;
}

// 견적서 타입
export interface Quote {
  id: string;
  quoteNumber: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  companyName: string;
  companyAddress: string;
  companyPhone: string;
  companyEmail: string;
  items: QuoteItem[];
  totalAmount: number;
  tax: number;
  issueDate: Date;
  expiryDate: Date;
  status: QuoteStatus;
  notes?: string;
  notionUrl: string;
}

// 네비게이션 아이템 타입
export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

// 사이트 설정 타입
export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: string;
  keywords: string[];
}
