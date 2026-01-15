# 노션 견적서 CMS

노션에서 작성한 견적서를 클라이언트가 웹에서 조회하고 PDF로 다운로드할 수 있는 시스템입니다.

## 🎯 프로젝트 개요

**목적**: 노션 데이터베이스를 CMS로 활용하여 견적서를 관리하고, 고유 URL을 통해 클라이언트에게 견적서를 공유할 수 있는 웹 애플리케이션

**사용자**:
- 견적서를 발행하는 사업자(관리자)
- 견적서를 받는 클라이언트(고객)

## 📱 주요 페이지

1. **견적서 목록 페이지** (관리자용) - 루트 경로 `/`
   - 노션에서 작성된 전체 견적서 목록 확인
   - 각 견적서의 고유 URL 복사
   - 노션 데이터 수동 동기화

2. **견적서 조회 페이지** (클라이언트용) - `/quote/[id]`
   - 고유 URL로 견적서 내용 확인
   - PDF 다운로드
   - 링크 복사

3. **404 페이지**
   - 존재하지 않는 견적서 접근 시 안내

## ⚡ 핵심 기능

### MVP 필수 기능
- **F001**: 노션 데이터 연동 - 노션 API를 통한 견적서 데이터 읽기
- **F002**: 견적서 웹 조회 - 고유 URL로 견적서 내용 확인
- **F003**: PDF 다운로드 - 견적서를 PDF 파일로 다운로드
- **F004**: 견적서 고유 URL - 각 견적서마다 고유한 공유 가능한 URL
- **F010**: 견적서 목록 조회 - 관리자용 견적서 목록 대시보드
- **F011**: 견적서 상태 표시 - 발행됨/만료됨 상태 표시
- **F012**: 반응형 디자인 - 모바일/태블릿/데스크톱 대응

## 🛠️ 기술 스택

### 프론트엔드
- **Next.js 16** (App Router) - React 풀스택 프레임워크
- **TypeScript 5.x** - 타입 안전성
- **React 19** - UI 라이브러리

### 스타일링 & UI
- **TailwindCSS 4** - 유틸리티 CSS 프레임워크
- **shadcn/ui** - React 컴포넌트 라이브러리
- **Lucide React** - 아이콘 라이브러리
- **Framer Motion** - 애니메이션

### 폼 & 검증
- **React Hook Form** - 폼 상태 관리
- **Zod** - 스키마 검증

### 백엔드 & 데이터
- **Notion API** - 견적서 데이터 소스 (CMS)
- **@notionhq/client** - 노션 API 클라이언트
- **Next.js API Routes** - API 엔드포인트

### PDF 생성
- **@react-pdf/renderer** - React 기반 PDF 생성

## 🚀 시작하기

### 환경변수 설정

`.env.example` 파일을 참고하여 `.env.local` 파일을 생성하고 다음 환경변수를 설정하세요:

```env
# Notion API
NOTION_API_KEY=secret_xxxxxxxxxxxxx
NOTION_QUOTES_DATABASE_ID=xxxxxxxxxxxxx
NOTION_ITEMS_DATABASE_ID=xxxxxxxxxxxxx

# 애플리케이션 설정
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 의존성 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

### 프로덕션 서버 실행

```bash
npm run start
```

## 🗄️ 데이터 모델

### Quote (견적서)
- id, quoteNumber, clientName, clientEmail, clientPhone
- companyName, companyAddress, companyPhone, companyEmail
- items (QuoteItem[]), totalAmount, tax
- issueDate, expiryDate, status, notes, notionUrl

### QuoteItem (견적 항목)
- id, itemName, description, quantity, unitPrice, amount, quoteId

## 📋 개발 상태

### 완료
- ✅ 기본 프로젝트 구조 설정
- ✅ 타입 정의 및 상수 설정
- ✅ 견적서 목록 페이지 (Mock 데이터)
- ✅ 견적서 조회 페이지 (Mock 데이터)
- ✅ 404 페이지

### 진행 예정
- ⏳ Notion API 연동
- ⏳ PDF 다운로드 기능
- ⏳ 노션 데이터베이스 구조 설정
- ⏳ Vercel 배포

## 📖 문서

- [PRD 문서](./docs/PRD.md) - 상세 요구사항 및 기능 명세
- [개발 가이드](./CLAUDE.md) - 개발 지침 및 컨벤션

## 🔐 보안 참고사항

- 노션 API 키는 절대 클라이언트에 노출되지 않도록 주의
- 환경변수는 `.env.local` 파일에만 저장 (Git 제외)
- MVP 버전은 URL 기반 접근만 지원 (향후 인증 추가 예정)

## 📄 라이선스

이 프로젝트는 개인 프로젝트이며, 상업적 사용 시 별도 협의가 필요합니다.
