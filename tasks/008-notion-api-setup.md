# Task 008: 노션 API 연동 설정

## 개요

노션 SDK를 설치하고 환경변수를 설정하여 노션 데이터베이스와 연동할 수 있는 기반을 구축합니다.
노션에 견적서 데이터베이스와 견적 항목 데이터베이스를 생성하고 샘플 데이터를 입력합니다.

## 명세서

- 노션 SDK (@notionhq/client) 패키지 설치
- 노션 API 키 발급 및 환경변수 설정
- 노션 데이터베이스 구조 설계 및 생성
- 샘플 데이터 입력 및 연결 테스트

## 관련 파일

- `.env.local` - 환경변수 설정 파일
- `.env.example` - 환경변수 예시 파일
- `src/lib/notion.ts` - 노션 클라이언트 설정 파일 (신규 생성)

## 수락 기준

- [ ] @notionhq/client 패키지가 설치됨
- [ ] 환경변수 파일(.env.local)에 NOTION_API_KEY, NOTION_QUOTES_DATABASE_ID, NOTION_ITEMS_DATABASE_ID가 설정됨
- [ ] .env.example 파일에 필요한 환경변수 목록이 문서화됨
- [ ] 노션 워크스페이스에 견적서 데이터베이스가 생성됨
- [ ] 노션 워크스페이스에 견적 항목 데이터베이스가 생성됨
- [ ] 두 데이터베이스가 Relation으로 연결됨
- [ ] 최소 1개 이상의 샘플 견적서 데이터가 입력됨
- [ ] 노션 클라이언트 초기화 코드가 작성됨

## 구현 단계

### 1단계: 노션 SDK 설치

- [ ] npm install @notionhq/client 실행
- [ ] package.json에 의존성 추가 확인

### 2단계: 노션 API 설정

- [ ] Notion Developers (https://developers.notion.com/) 에서 Integration 생성
- [ ] Internal Integration으로 API 키 발급
- [ ] 노션 워크스페이스에 Integration 연결 (Connections에 추가)

### 3단계: 환경변수 설정

- [ ] .env.local 파일 생성 (gitignore에 포함되어 있음)
- [ ] NOTION_API_KEY 설정
- [ ] NOTION_QUOTES_DATABASE_ID 설정
- [ ] NOTION_ITEMS_DATABASE_ID 설정
- [ ] .env.example 파일 업데이트

### 4단계: 노션 데이터베이스 생성

#### 견적서 데이터베이스 속성:
| 속성명 | 타입 | 설명 |
|--------|------|------|
| 견적서 번호 | Title | 견적서 고유 번호 (예: QT-2026-001) |
| 고객명 | Text | 견적서 받을 고객 이름 |
| 고객 이메일 | Email | 고객 이메일 주소 |
| 고객 연락처 | Phone Number | 고객 전화번호 |
| 총 금액 | Number | 최종 견적 금액 (KRW) |
| 발행일 | Date | 견적서 발행 날짜 |
| 유효기간 | Date | 견적 유효 만료일 |
| 상태 | Select | active(발행됨), expired(만료됨) |
| 견적 항목 | Relation | 견적 항목 데이터베이스와 연결 |
| 비고 | Text | 특이사항 메모 |

#### 견적 항목 데이터베이스 속성:
| 속성명 | 타입 | 설명 |
|--------|------|------|
| 품목명 | Title | 제품/서비스 이름 |
| 설명 | Text | 품목 상세 설명 |
| 수량 | Number | 구매 수량 |
| 단가 | Number | 개당 가격 |
| 금액 | Formula | 수량 x 단가 자동 계산 |
| 소속 견적서 | Relation | 견적서 데이터베이스와 연결 |

- [ ] 견적서 데이터베이스 생성
- [ ] 견적 항목 데이터베이스 생성
- [ ] 두 데이터베이스 Relation 연결 설정
- [ ] Integration을 두 데이터베이스에 연결 (Share > Connections)

### 5단계: 샘플 데이터 입력

- [ ] 샘플 견적서 1개 이상 입력
- [ ] 샘플 견적 항목 2개 이상 입력 (견적서와 연결)

### 6단계: 노션 클라이언트 설정 파일 작성

- [ ] src/lib/notion.ts 파일 생성
- [ ] 노션 클라이언트 초기화 코드 작성
- [ ] 데이터베이스 ID 상수 정의
- [ ] 기본 타입 변환 유틸리티 함수 작성

## 테스트 체크리스트

- [ ] 환경변수가 올바르게 로드되는지 확인 (console.log로 임시 확인)
- [ ] 노션 클라이언트가 정상적으로 초기화되는지 확인
- [ ] 데이터베이스 ID가 올바른지 확인

## 변경 사항 요약

> 작업 완료 후 이 섹션을 업데이트합니다.

### 생성된 파일

- 없음 (작업 완료 후 작성)

### 수정된 파일

- 없음 (작업 완료 후 작성)

### 삭제된 파일

- 없음 (작업 완료 후 작성)

## 참고 사항

- 노션 API 키는 절대 Git에 커밋하지 않습니다
- Integration은 Internal로 생성하여 워크스페이스 내에서만 사용
- 데이터베이스에 Integration 연결을 잊지 말 것 (Share > Connections)
