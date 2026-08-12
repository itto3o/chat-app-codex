# 디렉터리 구조

> 이 파일은 **프로젝트**의 폴더 구조를 설명합니다.
> 그룹 1, 기능 ③(Next.js/NestJS 골격 만들기)에서 **실제로 만들어진 구조**에 맞춰 갱신했습니다. (2026-08-12)
> 그룹 1, 기능 ④(Docker PostgreSQL 띄우기)에서 `docker-compose.yml`을 반영했습니다. (2026-08-12)
> 그룹 1, 기능 ⑤에서 tester가 찾은 **빠진 파일들**(`postcss.config.mjs`, `next-env.d.ts`, 각 앱의 `README.md`, tester가 추가한 테스트 파일 등)을 실제 폴더와 대조해 보완했습니다. (2026-08-12)
> 그룹 1 검토(reviewer)에서 남아 있던 `apps/web/tsconfig.tsbuildinfo`(빌드 캐시, git 추적 제외) 설명을 추가했습니다. (2026-08-12)
> 화면(Next.js)과 서버(NestJS)가 나뉘어 있으므로 두 폴더로 나눕니다.

## 프로젝트 구조 (실제)

```
(프로젝트 루트) — pnpm 워크스페이스
├── docs/                        # 작업 문서
│   ├── project-overview.md      # 프로젝트 개요
│   ├── code-style.md            # 코딩 스타일
│   ├── commands.md              # 빌드·테스트·실행 명령
│   ├── design.md                # 디자인 규칙
│   ├── data-model.md            # 데이터 설계
│   ├── architecture.md          # 전체 기술 설계
│   ├── git-policy.md            # git 브랜치 정책
│   ├── directory-structure.md   # 이 파일
│   ├── plan.md                  # 지금 작업 중인 계획
│   ├── domains.md               # 도메인(기능 영역) 목록 (reviewer가 확정 — 아직 안 만들어짐)
│   └── plans-done/<도메인>/      # 완성된 계획 보관 (아직 없음)
│
├── apps/
│   ├── web/                     # 화면 (Next.js, App Router, 포트 3000)
│   │   ├── src/
│   │   │   ├── app/             #   페이지 (지금은 page.tsx 하나뿐 — 빈 화면)
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   ├── page.test.ts #     tester가 추가한 검증 테스트 (page.tsx의 "Hello world!" 렌더링 확인)
│   │   │   │   └── globals.css
│   │   │   └── example.test.ts  #   Vitest가 도는지 확인하는 예시 테스트
│   │   │       (auth/user/room/message/common 도메인 폴더는 그룹 2부터 추가 예정)
│   │   ├── vitest.config.mts
│   │   ├── next.config.ts
│   │   ├── next-env.d.ts        # Next.js가 자동으로 만드는 타입 참고 파일 (직접 수정하지 않음, git에 안 올라감)
│   │   ├── postcss.config.mjs   # Tailwind CSS를 쓰기 위한 PostCSS 설정 (create-next-app이 자동 생성)
│   │   ├── tsconfig.json
│   │   ├── eslint.config.mjs
│   │   ├── .gitignore           # create-next-app이 자동 생성한 웹 프로젝트 전용 무시 목록 (루트 .gitignore와 별개로 함께 적용됨)
│   │   ├── README.md            # create-next-app이 자동 생성한 기본 안내 문서 (Next.js 사용법)
│   │   └── package.json         #   scripts: dev, build, start, lint, typecheck, test
│   │       (apps/web/tsconfig.tsbuildinfo 는 타입 검사(pnpm typecheck)를 빠르게 하려고 TypeScript가
│   │        자동으로 만드는 캐시 파일이라 git에 안 올라감 — apps/api/dist/ 와 같은 이유로 목록에서 뺌)
│   │
│   └── api/                     # 서버 (NestJS, 포트 3001)
│       ├── src/
│       │   ├── main.ts          #   서버 시작점 (포트 3001)
│       │   ├── app.module.ts
│       │   ├── app.controller.ts #  GET /, GET /health
│       │   ├── app.service.ts
│       │   ├── app.controller.spec.ts # coder가 만든 예시 테스트 (DI 컨테이너 없이 클래스 직접 확인)
│       │   └── app.health.spec.ts     # tester가 추가한 검증 테스트 (NestJS 테스트 모듈로 실제 HTTP 요청까지 확인)
│       │       (auth/user/room/message/common 도메인 폴더는 그룹 2부터 추가 예정)
│       ├── vitest.config.mts
│       ├── nest-cli.json
│       ├── tsconfig.json
│       ├── tsconfig.build.json
│       ├── eslint.config.mjs
│       ├── README.md            # nest new가 자동 생성한 기본 안내 문서 (NestJS 사용법)
│       └── package.json         #   scripts: build, start, start:dev, start:debug,
│                                 #   start:prod, lint, typecheck, test, test:watch, format
│       (apps/api/dist/ 는 `pnpm build`·typecheck 실행 시 생기는 빌드 결과물이며 git에 안 올라감 — 여기 목록에서 뺌)
│
├── package.json                 # 루트 — 워크스페이스 공용 스크립트 (dev:web, dev:api, typecheck, test, format)
├── pnpm-workspace.yaml           # pnpm 워크스페이스 정의 (apps/*)
├── pnpm-lock.yaml                # pnpm이 자동으로 관리하는 잠금 파일 (직접 수정하지 않음, Prettier 서식 정리 대상에서도 제외)
├── .prettierrc.json              # Prettier 공용 설정 (화면·서버 공통, docs/ 는 제외)
├── .prettierignore
├── docker-compose.yml            # PostgreSQL 개발용(db)·테스트용(db-test) 컨테이너 (그룹 1, 기능 ④에서 추가)
├── postgres-data/                # 개발용 DB 데이터가 저장되는 폴더 (docker compose up으로 자동 생성, git에 안 올라감)
├── .docker-data/                 # 테스트용 DB 데이터가 저장되는 폴더 (.docker-data/db-test, 마찬가지로 git에 안 올라감)
├── .env                          # 실제 비밀값 (구글 키·DB 비밀번호 등, git에 안 올라감 — 사용자가 직접 채움)
├── .env.example                  # .env에 어떤 항목이 필요한지 보여주는 값 없는 예시 (git에 올라감)
├── LICENSE                       # 이 프로젝트의 라이선스 (MIT, 저작권자 itto3o — 2026-08-12 추가)
├── node_modules/                 # pnpm이 설치한 패키지들 (git에 안 올라감, pnpm install로 언제든 다시 만듦)
└── .gitignore                    # .env·node_modules 등 올리지 않을 것
```

> **코드는 도메인별로** 폴더를 나눕니다 (`docs/domains.md`의 도메인과 일치: auth · user · room · message · common).
> 화면과 서버에 **같은 이름의 도메인 폴더**를 두어, 어디를 고쳐야 할지 바로 찾을 수 있게 합니다.
> **지금(기능 ③) 단계는 아직 도메인 폴더가 없습니다.** 화면·서버 모두 프레임워크가 기본으로 만든 뼈대 파일뿐이며, 실제 도메인 코드(로그인·방·메시지 등)를 만들기 시작하는 **그룹 2부터** 위 도메인별 폴더 구조를 적용합니다.
