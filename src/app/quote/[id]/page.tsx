"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Download, Copy, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/shared/Container";
import { formatCurrency, QUOTE_STATUS_LABELS, isQuoteExpired } from "@/lib/constants";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { toast } from "sonner";
import type { Quote } from "@/types";

// 견적서 조회 페이지 (클라이언트용)
export default function QuoteViewPage() {
  const params = useParams();
  const quoteId = params?.id as string;
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        // TODO: API 연동 - 실제 Notion에서 데이터 가져오기
        const mockQuote: Quote = {
          id: quoteId,
          quoteNumber: "QT-2026-001",
          clientName: "홍길동",
          clientEmail: "hong@example.com",
          clientPhone: "010-1234-5678",
          companyName: "ABC 컴퍼니",
          companyAddress: "서울시 강남구 테헤란로 123",
          companyPhone: "02-1234-5678",
          companyEmail: "info@abc.com",
          items: [
            {
              id: "1",
              itemName: "웹사이트 디자인",
              description: "반응형 웹사이트 디자인 작업",
              quantity: 1,
              unitPrice: 5000000,
              amount: 5000000,
              quoteId,
            },
            {
              id: "2",
              itemName: "프론트엔드 개발",
              description: "React 기반 프론트엔드 개발",
              quantity: 1,
              unitPrice: 8000000,
              amount: 8000000,
              quoteId,
            },
          ],
          totalAmount: 13000000,
          tax: 1300000,
          issueDate: new Date("2026-01-15"),
          expiryDate: new Date("2026-02-15"),
          status: "active",
          notes: "프로젝트 일정은 협의 후 조정 가능합니다.",
          notionUrl: "https://notion.so/example",
        };

        setQuote(mockQuote);
      } catch (error) {
        toast.error("견적서를 불러오는데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    if (quoteId) {
      fetchQuote();
    }
  }, [quoteId]);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("링크가 복사되었습니다.");
  };

  const handleDownloadPDF = () => {
    toast.info("PDF 다운로드 기능은 곧 추가됩니다.");
  };

  if (loading) {
    return (
      <Container className="py-12">
        <div className="text-center">
          <p className="text-muted-foreground">견적서를 불러오는 중...</p>
        </div>
      </Container>
    );
  }

  if (!quote) {
    return (
      <Container className="py-12">
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <h2 className="mb-2 text-2xl font-bold">견적서를 찾을 수 없습니다</h2>
            <p className="text-muted-foreground">
              존재하지 않거나 삭제된 견적서입니다.
            </p>
          </CardContent>
        </Card>
      </Container>
    );
  }

  const expired = isQuoteExpired(quote.expiryDate);
  const finalStatus = expired ? "expired" : quote.status;

  return (
    <Container className="py-12">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">{quote.quoteNumber}</h1>
            <Badge variant={finalStatus === "active" ? "default" : "secondary"}>
              {QUOTE_STATUS_LABELS[finalStatus]}
            </Badge>
          </div>
          <p className="text-muted-foreground">
            발행일: {format(quote.issueDate, "yyyy년 MM월 dd일", { locale: ko })}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleCopyUrl}>
            <Copy className="mr-2 h-4 w-4" />
            링크 복사
          </Button>
          <Button onClick={handleDownloadPDF}>
            <Download className="mr-2 h-4 w-4" />
            PDF 다운로드
          </Button>
        </div>
      </div>

      <div className="mb-8 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>발행 회사</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <p className="text-sm text-muted-foreground">회사명</p>
              <p className="font-semibold">{quote.companyName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">주소</p>
              <p>{quote.companyAddress}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">연락처</p>
              <p>{quote.companyPhone}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">이메일</p>
              <p>{quote.companyEmail}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>고객 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <p className="text-sm text-muted-foreground">이름</p>
              <p className="font-semibold">{quote.clientName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">이메일</p>
              <p>{quote.clientEmail}</p>
            </div>
            {quote.clientPhone && (
              <div>
                <p className="text-sm text-muted-foreground">연락처</p>
                <p>{quote.clientPhone}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>견적 내역</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="pb-3 text-left font-semibold">품목명</th>
                  <th className="pb-3 text-left font-semibold">설명</th>
                  <th className="pb-3 text-right font-semibold">수량</th>
                  <th className="pb-3 text-right font-semibold">단가</th>
                  <th className="pb-3 text-right font-semibold">금액</th>
                </tr>
              </thead>
              <tbody>
                {quote.items.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="py-3 font-medium">{item.itemName}</td>
                    <td className="py-3 text-muted-foreground">{item.description}</td>
                    <td className="py-3 text-right">{item.quantity}</td>
                    <td className="py-3 text-right">{formatCurrency(item.unitPrice)}</td>
                    <td className="py-3 text-right font-semibold">
                      {formatCurrency(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Separator className="my-4" />

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">소계</span>
              <span className="font-semibold">{formatCurrency(quote.totalAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">부가세 (10%)</span>
              <span className="font-semibold">{formatCurrency(quote.tax)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg">
              <span className="font-bold">총 견적 금액</span>
              <span className="font-bold text-primary">
                {formatCurrency(quote.totalAmount + quote.tax)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {quote.notes && (
        <Card>
          <CardHeader>
            <CardTitle>특이사항</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-muted-foreground">{quote.notes}</p>
          </CardContent>
        </Card>
      )}

      <div className="mt-8 rounded-lg bg-muted/50 p-4">
        <p className="text-sm text-muted-foreground">
          이 견적서는 {format(quote.expiryDate, "yyyy년 MM월 dd일", { locale: ko })}까지 유효합니다.
        </p>
      </div>
    </Container>
  );
}
