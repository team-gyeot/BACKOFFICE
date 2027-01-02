# GYEOT Backoffice

첫살림 ‘청년의 뜰’ 시범 운영을 위한 재정메이트용 웹 백오피스입니다.

| 항목            | 내용                                        |
| --------------- | ------------------------------------------- |
| 패키지 매니저   | **pnpm** (`packageManager`: `pnpm@10.20.0`) |
| 빌드 도구       | Vite 8                                      |
| 언어            | TypeScript                                  |
| UI              | React 19                                    |
| 라우팅          | React Router 8 (`createBrowserRouter`)      |
| 스타일          | vanilla-extract                             |
| 서버 상태       | TanStack Query                              |
| 클라이언트 상태 | Zustand Vanilla Store (`createStore`)       |
| HTTP            | Axios                                       |
| 검증            | Zod                                         |

> npm / yarn 대신 **반드시 pnpm**을 사용하세요.

스타일 작성은 [vanilla-extract 가이드](./docs/vanilla-extract.md)를 따릅니다.

---

## 빠른 시작

```bash
pnpm install

# 환경 변수 (필요한 경우)
cp .env.example .env   # Windows: copy .env.example .env

pnpm dev
```

기본 주소는 `http://localhost:3001/login`입니다.

### 환경 변수

| 변수                | 설명         | 예시   |
| ------------------- | ------------ | ------ |
| `VITE_API_BASE_URL` | API Base URL | `/api` |

`/api` 요청은 Vite 프록시가 `http://localhost:8080`으로 넘깁니다. 서버 주소가 정해지면 `vite.config.ts`의 `server.proxy`를 바꿉니다.

---

## 스크립트

| 명령                 | 설명                            |
| -------------------- | ------------------------------- |
| `pnpm dev`           | Vite 개발 서버                  |
| `pnpm build`         | TypeScript 검사 + 프로덕션 빌드 |
| `pnpm preview`       | 빌드 결과 미리보기              |
| `pnpm lint`          | ESLint                          |
| `pnpm format`        | Prettier 포맷 적용              |
| `pnpm format:check`  | Prettier 검사만                 |
| `pnpm test`          | Vitest 한 번 실행               |
| `pnpm test:watch`    | Vitest watch 모드               |
| `pnpm test:coverage` | 커버리지 리포트                 |

---

## 프로젝트 구조

화면과 기능을 중심으로 코드를 구성합니다.

```text
src/
├── app/                 # 앱 진입 조립
│   ├── App.tsx
│   ├── router.tsx
│   └── providers.tsx    # QueryClient, ErrorBoundary, Toaster
├── pages/               # 로그인, 과제 내기, 수업 전 요약, 담당 청년, 404
├── features/            # auth 라우트 접근 제어
├── components/
│   ├── ui/              # Button, TextField, Checkbox, ErrorState
│   └── layout/          # AdminLayout, SideNav
├── api/                 # Axios 인스턴스, 공통 오류, QueryClient
├── stores/              # Zustand Vanilla Store, 미리보기 상태
├── assets/              # 브랜드 이미지, 아이콘, 메뉴 이미지
├── styles/              # tokens, reset, typography
├── utils/
├── constants/           # APP_NAME, ROUTES
├── test/                # setup, MSW handlers, renderWithProviders
└── main.tsx
```

### 계층 역할

| 영역         | 역할                                                                   |
| ------------ | ---------------------------------------------------------------------- |
| `pages`      | 라우트 화면에서 features와 components를 조합하고 화면 전용 상태를 관리 |
| `features`   | 실제 기능. 필요할 때만 `api.ts` / `hooks.ts` / `components/` 분리      |
| `components` | 도메인에 종속되지 않는 공통 UI·레이아웃                                |
| `api`        | Axios, interceptor, 공통 `ApiError`, QueryClient                       |
| `stores`     | 여러 화면이 공유하는 클라이언트 상태만                                 |

### 의존성 규칙

1. `pages` → features, components, stores 사용 가능
2. `features` → 공통 components, api, stores, utils 사용 가능
3. 공통 `components`는 특정 feature를 import하지 않음
4. feature 간 직접 import는 최소화
5. 서버 데이터는 **TanStack Query**, 공유 클라이언트 상태만 **Zustand**
6. 순환 참조를 피하고 `index.ts`는 필요한 경우에만 사용

### 라우트 (현재)

| 경로           | 화면 및 동작                                                                |
| -------------- | --------------------------------------------------------------------------- |
| `/`            | 접근 조건을 충족하면 `/assignments`로 이동하고, 그 외에는 `/login`으로 이동 |
| `/login`       | L-01 재정메이트 로그인 폼                                                   |
| `/assignments` | M-01 과제 내기 화면. 예시 데이터로 과제 선택과 메시지 입력을 확인           |
| `/summary`     | M-02 수업 전 요약 안내 화면                                                 |
| `/youth`       | M-03 담당 청년 명단 및 M-03a 청년 추가·다시 연결 창                         |
| `*`            | 404                                                                         |

`RequireAuth`는 관리 화면 진입을 제어합니다. 현재 로그인 폼은 이메일 형식과 필수 입력을 검사합니다. 실제 계정 확인과 로그인 API 연동은 구현 전입니다.

### L-01 → M-01 → M-03·M-03a 개발용 미리보기

1. `pnpm dev`를 실행하고 [개발용 로그인 화면](http://localhost:3001/login?preview=1)을 엽니다.
2. 테스트용 이메일 `mate@gyeot.test`와 비밀번호 `test`를 입력하고 로그인 버튼을 누르거나 Enter를 누릅니다. 비밀번호는 공백만 입력하면 제출할 수 없습니다.
3. 과제 내기 화면에서 `추가하기 →` 또는 사이드바의 `담당 청년`을 눌러 `/youth`로 이동합니다.
4. `+ 청년 추가`에서 구분용 이름 `목요일 A`를 입력하고 `링크 만들기` → `복사` → `완료`를 누릅니다. 초대 대기가 1명에서 2명으로 늘고 두 명단에 `참여 전`으로 표시되는지 확인합니다.
5. 참여 중인 청년의 `다시 연결`, 다음 수업일 변경, `참여 중지`와 대기자의 `링크 다시 보내기`를 확인합니다. 수업일 선택 기준은 2026년 12월 15일입니다. 과제 내기로 돌아가 참여 인원과 전체 수신자 수를 확인합니다.

미리보기는 Vite 개발 서버에서만 동작합니다. 이메일 형식과 비밀번호 입력만 확인하며 로그인 유지 체크박스는 폼 안에서만 동작합니다. 일반 `/login`과 `pnpm preview`에서 실행한 빌드는 입력 검증 후 로그인 화면에 머뭅니다. 미리보기에서 수업 전 요약은 비활성화됩니다.

명단과 변경 내용은 메모리에만 유지됩니다. 새로고침하면 `/login`으로 돌아가고 다음 미리보기에서 초기 명단을 다시 사용합니다. 복사하는 `preview.invalid` 링크는 화면 검토용입니다. 실제 계정 인증, 링크 전달, 기기 연결, 과제 전달, API 요청 및 브라우저 저장소 기록은 없습니다.

### 화면

- `/login`은 독립 화면입니다. 1280×760에서 브랜드 패널과 로그인 카드를 나란히 배치하고 900px 이하에서 세로로 배치합니다.
- 관리 화면은 `AdminLayout`의 216px 사이드바와 본문 여백 `23px 28px 24px`을 사용합니다. 페이지에서 좌우 여백을 중복으로 지정하지 않습니다.
- 새 화면은 `pages`에 작성하고 `constants`의 `ROUTES`와 `app/router.tsx`에 등록합니다. 관리 메뉴는 `SideNav`의 `NAV_ITEMS`에서 관리합니다.
- 화면 작업 전 [공통 컴포넌트 규칙](./.cursor/rules/shared-components.mdc)과 [레이아웃 규칙](./.cursor/rules/page-layout.mdc)을 확인합니다.

---

## 개발 팁

- 경로 alias: `@/` → `src/`
- 패키지 추가: `pnpm add <pkg>` / 개발 의존성: `pnpm add -D <pkg>`
- 스타일 파일은 `./Foo.css.ts`로 import (Vite `*.css` 모듈 선언과 충돌 방지)
- 색·간격은 `colors` / `vars` 토큰만 사용

---

## PR 올리기 전 필수 사항

1. 작업 브랜치에 최신 `develop` 변경을 반영한다.
2. **Push 전** 로컬에서 빌드·테스트가 통과하는지 확인한다.
   - `pnpm build`, `pnpm test`, `pnpm lint`
   - 확인 결과(스크린샷)를 PR에 첨부한다.
3. Merge 시 컨플릭트가 나면 **자체 해결**한다. 리뷰가 끝나면 **self Merge**한다.

### 브랜치 만들 때 필수 사항

**브랜치 룰**

- `develop` 직접 push 금지
- 리뷰어는 **0~1명** 지정하며, 지정한 경우 리뷰를 완료한 후 Merge

**순서**

1. 기존 이슈를 확인하고 필요한 경우 이슈를 생성한다.
2. `develop` 브랜치에서 최신 변경을 Pull 한다.
3. 최신 `develop`에서 `{type}/#{Issue Number}` 형식으로 작업 브랜치를 만든다.

### 금지 사항

- `-force` / 강제 푸시 금지
- `develop`으로 직접 Push 금지
- 깃이 꼬이면 담당자와 상의한다. 강제 푸시 대신 재클론·재연결을 우선한다.

### 시크릿 / 환경 파일

다음 파일은 **절대 커밋하지 않는다.**

- `.env`, `.env.local`, `.env.*.local`
- API 키, 토큰, 자격 증명이 들어간 설정 파일

---

## Branch Convention

| 브랜치                   | 역할                             |
| ------------------------ | -------------------------------- |
| `main`                   | 배포 브랜치                      |
| `develop`                | 개발 기본 브랜치 (default)       |
| `{type}/#{Issue Number}` | `develop`에서 파생한 작업 브랜치 |

```
feat/#1
fix/#2
docs/#10
refactor/#6
```

이슈·PR 템플릿은 `.github/`에 있습니다.

---

## 커밋 컨벤션

[Conventional Commits](https://www.conventionalcommits.org/)를 기반으로 한 팀 규칙을 따릅니다.

| Type       | 설명                                             |
| ---------- | ------------------------------------------------ |
| `Feat`     | 새로운 기능 구현                                 |
| `Delete`   | 불필요한 코드나 파일 삭제                        |
| `Mod`      | 코드 및 내부 파일 수정                           |
| `Add`      | feat 이외의 부수적인 코드, 파일, 라이브러리 추가 |
| `Fix`      | 버그 및 오류 해결                                |
| `Chore`    | 버전, 패키지 구조, 함수·변수명 변경 등 작은 작업 |
| `HOTFIX`   | 배포본 긴급 수정                                 |
| `Rename`   | 파일·폴더명 수정                                 |
| `Docs`     | README, Wiki 등 문서 작업                        |
| `Refactor` | 코드 리팩토링                                    |
| `Comment`  | 주석 추가 및 변경                                |
| `Test`     | 테스트 추가·수정                                 |
| `Style`    | 포맷팅만 변경, 로직 변경 없음                    |

```
[type] #Issue Number 제목(작업 내용)

본문 (한 줄로 설명이 가능하면 생략)
```

예시:

```
[Feat] #12 재정메이트 로그인 화면 구현
[Fix] #12 사이드바 메뉴 선택 표시 수정
[Chore] #1 Vite React 백오피스 기초 세팅
```

이슈 번호는 있으면 `#12`처럼 붙이고, 없으면 `[Feat] 제목`만 써도 됩니다.

### 커밋 시 자동 검사

`git commit`을 하면 Husky가 두 단계로 검사합니다. 하나라도 실패하면 커밋이 만들어지지 않습니다. 테스트, 타입 검사, 저장소 전체 린트는 이 훅에 없습니다.

**1. 커밋 직전 (`pre-commit`)**

`pnpm lint-staged`가 스테이징된 파일만 검사합니다. 스테이징된 파일이 없으면 통과합니다. 고친 파일은 다시 스테이징합니다.

| 대상              | 검사                            |
| ----------------- | ------------------------------- |
| `*.{ts,tsx}`      | ESLint `--fix`, 이어서 Prettier |
| `*.{json,md,css}` | Prettier                        |

**2. 커밋 메시지 (`commit-msg`)**

`pnpm exec commitlint --edit`가 제목을 검사합니다.

- 형식은 `[Feat] 제목` 또는 `[Feat] #12 제목`입니다.
- 타입은 위 표의 `Feat`, `Delete`, `Mod`, `Add`, `Fix`, `Chore`, `HOTFIX`, `Rename`, `Docs`, `Refactor`, `Comment`, `Test`, `Style`만 됩니다.
- 제목은 100자 이내여야 합니다.
- `bad message`처럼 형식이 다르면 커밋이 중단됩니다.

---

## 라이선스

Private (`package.json` `private: true`)
