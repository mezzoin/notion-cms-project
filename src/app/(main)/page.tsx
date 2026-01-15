"use client";

import { useState } from "react";
import { RefreshCw, Copy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/shared/Container";
import { formatCurrency, QUOTE_STATUS_LABELS } from "@/lib/constants";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { toast } from "sonner";
import type { Quote } from "@/types";

// 임시 Mock 데이터 (향후 Notion API 연동 시 제거)
const mockQuotes: Quote[] = [
  {
    id: "1",
    quoteNumber: "QT-2026-001",
    clientName: "홍길동",
    clientEmail: "hong@example.com",
    clientPhone: "010-1234-5678",
    companyName: "ABC 컴퍼니",
    companyAddress: "서울시 강남구",
    companyPhone: "02-1234-5678",
    companyEmail: "info@abc.com",
    items: [],
    totalAmount: 1500000,
    tax: 150000,
    issueDate: new Date("2026-01-15"),
    expiryDate: new Date("2026-02-15"),
    status: "active",
    notes: "프로젝트 A 견적서",
    notionUrl: "https://notion.so/example",
  },
];

// 견적서 목록 페이지 (관리자용)
export default function QuotesListPage() {
  const [quotes] = useState<Quote[]>(mockQuotes);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // 노션 데이터 동기화
  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      // TODO: Notion API 연동
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("견적서 목록을 업데이트했습니다.");
    } catch (error) {
      toast.error("업데이트에 실패했습니다.");
    } finally {
      setIsRefreshing(false);
    }
  };

  // URL 복사
  const handleCopyUrl = (quoteId: string) => {
    const url = `${window.location.origin}/quote/${quoteId}`;
    navigator.clipboard.writeText(url);
    toast.success("링크가 복사되었습니다.");
  };

  return (
    <Container className="py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight">견적서 관리</h1>
          <p className="text-muted-foreground">
            노션에서 작성된 견적서 목록을 확인하고 관리하세요.
          </p>
        </div>
        <Button onClick={handleRefresh} disabled={isRefreshing}>
          <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          새로고침
        </Button>
      </div>

      {quotes.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">아직 발행된 견적서가 없습니다.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              노션에서 견적서를 작성한 후 새로고침해주세요.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {quotes.map((quote) => (
            <Card key={quote.id} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {quote.quoteNumber}
                      <Badge
                        variant={quote.status === "active" ? "default" : "secondary"}
                      >
                        {QUOTE_STATUS_LABELS[quote.status]}
                      </Badge>
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {quote.clientName} ({quote.clientEmail})
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopyUrl(quote.id)}
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      링크 복사
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <a
                        href={`/quote/${quote.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        미리보기
                      </a>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-sm text-muted-foreground">총 금액</p>
                    <p className="text-lg font-semibold">
                      {formatCurrency(quote.totalAmount + quote.tax)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">발행일</p>
                    <p className="text-lg font-semibold">
                      {format(quote.issueDate, "yyyy년 MM월 dd일", { locale: ko })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">유효기간</p>
                    <p className="text-lg font-semibold">
                      {format(quote.expiryDate, "yyyy년 MM월 dd일", { locale: ko })}
                    </p>
                  </div>
                </div>
                {quote.notes && (
                  <p className="mt-4 text-sm text-muted-foreground">
                    비고: {quote.notes}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
}
