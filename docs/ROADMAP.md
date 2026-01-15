# 노션 견적서 CMS 개발 로드맵

노션에서 작성한 견적서를 클라이언트가 웹에서 조회하고 PDF로 다운로드할 수 있는 시스템

## 개요

**노션 견적서 CMS**는 견적서를 발행하는 사업자(관리자)와 견적서를 받는 클라이언트(고객)를 위한 견적서 관리 시스템으로 다음 기능을 제공합니다:

- **노션 데이터 연동 (F001)**: 노션 API를 통해 견적서 데이터베이스 읽기
- **견적서 웹 조회 (F002)**: 고유 URL로 견적서 내용을 웹에서 확인
- **PDF 다운로드 (F003)**: 견적서를 PDF 파일로 다운로드
- **견적서 고유 URL (F004)**: 각 견적서마다 고유한 공유 가능한 URL 생성
- **견적서 목록 조회 (F010)**: 노션에서 발행된 전체 견적서 목록 확인 (관리자용)
- **견적서 상태 표시 (F011)**: 견적서의 발행 상태 (발행됨, 만료됨 등)
- **반응형 디자인 (F012)**: 모바일/태블릿/데스크톱 대응

## 개발 워크플로우

1. **작업 계획**

   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - 새로운 작업을 포함하도록 `ROADMAP.md` 업데이트
   - 우선순위 작업은 마지막 완료된 작업 다음에 삽입

2. **작업 생성**

   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - `/tasks` 디렉토리에 새 작업 파일 생성
   - 명명 형식: `XXX-description.md` (예: `001-setup.md`)
   - 고수준 명세서, 관련 파일, 수락 기준, 구현 단계 포함
   - API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함 (Playwright MCP 테스트 시나리오 작성)
   - 예시를 위해 `/tasks` 디렉토리의 마지막 완료된 작업 참조
   - 초기 상태의 샘플로 `000-sample.md` 참조

3. **작업 구현**

   - 작업 파일의 명세서를 따름
   - 기능과 기능성 구현
   - API 연동 및 비즈니스 로직 구현 시 Playwright MCP로 테스트 수행 필수
   - 각 단계 후 작업 파일 내 단계 진행 상황 업데이트
   - 구현 완료 후 Playwright MCP를 사용한 E2E 테스트 실행
   - 테스트 통과 확인 후 다음 단계로 진행
   - 각 단계 완료 후 중단하고 추가 지시를 기다림

4. **로드맵 업데이트**

   - 로드맵에서 완료된 작업을 완료로 표시

---

## 개발 단계

### Phase 1: 애플리케이션 골격 구축

- **Task 001: 프로젝트 초기 설정 및 구조화** - 완료
  - See: `/tasks/001-project-setup.md`
  - Next.js 16 App Router 기반 프로젝트 생성
  - 디렉토리 구조 설정 (src/app, src/components, src/lib, src/types, src/providers)
  - TailwindCSS 4 및 shadcn/ui 설정
  - 기본 라우트 구조 생성 (/, /quote/[id])

- **Task 002: 타입 정의 및 상수 설정** - 완료
  - See: `/tasks/002-types-constants.md`
  - Quote, QuoteItem 인터페이스 정의
  - QuoteStatus enum 정의
  - 사이트 설정 및 네비게이션 상수 정의
  - 포맷팅 유틸리티 함수 작성 (formatCurrency, isQuoteExpired)

- **Task 003: 공통 레이아웃 컴포넌트 구현** - 완료
  - See: `/tasks/003-layout-components.md`
  - Header, Footer, Navigation 컴포넌트 구현
  - MobileMenu (반응형 네비게이션) 구현
  - Container, Logo 공통 컴포넌트 구현
  - ThemeProvider 및 ThemeToggle (다크모드) 구현

### Phase 2: UI/UX 완성 (더미 데이터 활용)

- **Task 004: 공통 UI 컴포넌트 라이브러리 구성** - 완료
  - See: `/tasks/004-ui-components.md`
  - shadcn/ui 기반 공통 컴포넌트 설치 및 구성
  - Button, Card, Badge, Dialog, Input 등 UI 컴포넌트
  - Framer Motion 기반 애니메이션 래퍼 컴포넌트 (FadeIn, SlideIn, ScrollReveal)

- **Task 005: 견적서 목록 페이지 UI 구현** - 완료
  - See: `/tasks/005-quotes-list-page.md`
  - 관리자용 견적서 목록 대시보드 UI 구현
  - 견적서 카드 컴포넌트 (견적서 번호, 고객명, 금액, 발행일, 상태)
  - URL 복사 버튼 및 미리보기 버튼 UI
  - 새로고침 버튼 (노션 동기화) UI
  - 더미 데이터로 화면 구성 완료

- **Task 006: 견적서 조회 페이지 UI 구현** - 완료
  - See: `/tasks/006-quote-view-page.md`
  - 클라이언트용 견적서 조회 페이지 UI 구현
  - 발행 회사 정보 카드, 고객 정보 카드 UI
  - 견적 내역 테이블 (품목명, 설명, 수량, 단가, 금액) UI
  - 합계 영역 (소계, 부가세, 총 견적 금액) UI
  - PDF 다운로드 버튼, 링크 복사 버튼 UI
  - 견적서 상태 뱃지 및 유효기간 표시 UI
  - 더미 데이터로 화면 구성 완료

- **Task 007: 에러 페이지 및 로딩 상태 UI 구현** - 완료
  - See: `/tasks/007-error-loading-pages.md`
  - 404 Not Found 페이지 구현
  - 견적서 로딩 상태 UI 구현
  - 견적서 없음 상태 UI 구현
  - 에러 바운더리 컴포넌트 구현

### Phase 3: 핵심 기능 구현

- **Task 008: 노션 API 연동 설정** - 우선순위
  - 노션 SDK (@notionhq/client) 설치 및 환경변수 설정
  - 노션 데이터베이스 생성 및 구조 설정 (견적서 DB, 견적 항목 DB)
  - 샘플 데이터 입력 및 API 연결 테스트
  - 환경변수 파일 (.env.local) 구성

- **Task 009: 노션 API 연동 및 데이터 페칭 구현 (F001)**
  - Next.js API Route 생성 (/api/quotes, /api/quotes/[id])
  - 노션 데이터베이스에서 견적서 목록 조회 로직 구현
  - 노션 데이터베이스에서 개별 견적서 조회 로직 구현
  - 노션 Relation 속성을 통한 견적 항목 조회 구현
  - 데이터 변환 로직 (Notion API 응답 -> Quote 타입)
  - Playwright MCP를 활용한 API 엔드포인트 통합 테스트

- **Task 010: 견적서 목록 페이지 API 연동 (F010, F011)**
  - 견적서 목록 페이지에서 API 호출로 실제 데이터 표시
  - 더미 데이터를 실제 API 호출로 교체
  - 새로고침 버튼 동작 구현 (revalidate)
  - 견적서 상태 자동 계산 (유효기간 기반 만료 처리)
  - 에러 핸들링 및 로딩 상태 처리
  - Playwright MCP를 활용한 목록 페이지 E2E 테스트

- **Task 011: 견적서 조회 페이지 API 연동 (F002, F004, F011)**
  - 견적서 조회 페이지에서 API 호출로 실제 데이터 표시
  - 더미 데이터를 실제 API 호출로 교체
  - 존재하지 않는 견적서 접근 시 404 처리
  - 만료된 견적서 상태 자동 표시
  - 에러 핸들링 및 로딩 상태 처리
  - Playwright MCP를 활용한 조회 페이지 E2E 테스트

- **Task 012: PDF 다운로드 기능 구현 (F003)**
  - React-PDF (@react-pdf/renderer) 설치 및 설정
  - PDF 견적서 템플릿 컴포넌트 구현
  - PDF 생성 및 다운로드 로직 구현
  - PDF 스타일링 (회사 로고, 테이블, 합계 영역)
  - 한글 폰트 지원 설정
  - Playwright MCP를 활용한 PDF 다운로드 기능 테스트

- **Task 013: 핵심 기능 통합 테스트**
  - Playwright MCP를 사용한 전체 사용자 플로우 테스트
  - 관리자 플로우: 목록 조회 -> URL 복사 -> 견적서 미리보기
  - 클라이언트 플로우: URL 접속 -> 견적서 확인 -> PDF 다운로드
  - API 연동 및 비즈니스 로직 검증
  - 에러 핸들링 및 엣지 케이스 테스트

### Phase 4: 반응형 디자인 최적화 및 배포

- **Task 014: 반응형 디자인 최적화 (F012)**
  - 모바일 레이아웃 최적화 (견적서 목록, 견적서 조회)
  - 태블릿 레이아웃 최적화
  - 견적서 테이블 모바일 대응 (스크롤 또는 카드 형태 전환)
  - PDF 다운로드 버튼 모바일 최적화
  - 터치 인터랙션 개선

- **Task 015: 성능 최적화 및 SEO**
  - 이미지 최적화 (Next.js Image 컴포넌트)
  - 페이지 메타데이터 설정 (title, description, og:image)
  - 견적서 조회 페이지 동적 메타데이터
  - 캐싱 전략 설정 (ISR, revalidate)
  - 로딩 성능 최적화 (Suspense, Streaming)

- **Task 016: 최종 테스트 및 배포**
  - 전체 기능 통합 테스트
  - 크로스 브라우저 테스트 (Chrome, Safari, Firefox, Edge)
  - 모바일 기기 테스트 (iOS Safari, Android Chrome)
  - Vercel 배포 설정
  - 환경변수 설정 (Vercel Environment Variables)
  - 배포 후 검증 테스트

---

## 기술 스택

| 분류 | 기술 |
|------|------|
| **프레임워크** | Next.js 16 (App Router), React 19, TypeScript 5.x |
| **스타일링** | TailwindCSS 4, shadcn/ui, Lucide React |
| **애니메이션** | Framer Motion |
| **폼/검증** | React Hook Form, Zod |
| **백엔드** | Notion API (@notionhq/client), Next.js API Routes |
| **PDF 생성** | React-PDF (@react-pdf/renderer) |
| **상태관리** | React useState/useEffect, next-themes |
| **배포** | Vercel |

---

## 환경변수 설정

```env
# Notion API
NOTION_API_KEY=secret_xxxxxxxxxxxxx
NOTION_QUOTES_DATABASE_ID=xxxxxxxxxxxxx
NOTION_ITEMS_DATABASE_ID=xxxxxxxxxxxxx

# 애플리케이션 설정
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

---

## 성공 지표 (MVP 검증)

- [ ] 노션 데이터베이스에서 견적서 데이터를 정상적으로 가져올 수 있는가?
- [ ] 클라이언트가 고유 URL로 견적서를 웹에서 확인할 수 있는가?
- [ ] PDF 다운로드가 모든 브라우저에서 정상 작동하는가?
- [ ] 모바일 환경에서도 견적서를 읽기 편한가?
- [ ] 견적서 페이지 로딩 속도가 3초 이내인가?

---

## MVP 이후 로드맵

### v1.1 (인증 및 권한)
- 관리자 로그인 기능
- URL 기반 액세스 토큰 (보안 강화)

### v1.2 (커뮤니케이션)
- 이메일 자동 발송 (Resend/SendGrid)
- 견적서 승인/거절 버튼

### v1.3 (고급 기능)
- 견적서 템플릿 다중 지원
- 견적서 히스토리 관리
- 결제 연동 (Stripe/Toss Payments)

---

**문서 버전**: 1.0
**최종 수정일**: 2026-01-15
**프로젝트명**: 노션 견적서 CMS
