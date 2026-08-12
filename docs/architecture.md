# 아키텍처 (전체 기술 설계)

> 프로젝트의 **큰 기술 구조**를 적습니다. **coder가 planner의 계획 규모에 맞춰 채웁니다** (작으면 간단히, 크면 자세히). reviewer가 코드와 맞는지 확인합니다.
> 세부는 다른 문서 참고: 폴더=directory-structure, 데이터=data-model, 명령·환경=commands.
> 그룹 1, 기능 ③(Next.js/NestJS 골격 만들기)에서 처음 채웠습니다. (2026-08-12)
> 그룹 1, 기능 ④(Docker PostgreSQL 띄우기)에서 데이터베이스 구성을 추가했습니다. (2026-08-12)

## 전체 구조 (접근 방식)

**화면(웹)과 서버를 완전히 분리한 구조**입니다. 한 저장소(모노레포) 안에 화면 프로젝트와 서버 프로젝트를 각각 두고, `pnpm` 워크스페이스로 묶어서 관리합니다.

```
브라우저 ── (HTTP 요청, 나중에 WebSocket도) ──> 서버(NestJS, :3001) ── (SQL) ──> PostgreSQL 개발용(Docker, 호스트 포트 5432)

자동 테스트 ── (SQL) ──> PostgreSQL 테스트용(Docker, 호스트 포트 5434, 개발용과 완전히 분리된 별도 컨테이너)
   ↑
화면(Next.js, :3000)이 브라우저에서 실행됨
```

- 화면(`apps/web`)과 서버(`apps/api`)는 **서로 다른 포트에서 따로 뜨는 독립된 프로그램**입니다. 화면이 서버 코드를 가져다 쓰지 않고, 화면에서 서버로는 항상 네트워크 요청(HTTP/WebSocket)으로만 이야기합니다.
- 지금(기능 ③~④) 단계에서는 아직 화면이 서버를 호출하지 않고, 서버도 아직 데이터베이스에 연결하지 않습니다(Prisma 미설치). 화면은 "Hello world!"만 있는 빈 페이지 하나, 서버는 `GET /`(프레임워크 기본 "Hello World!")와 `GET /health` 두 개만 있는 뼈대 상태입니다. 실제로 화면이 서버를 부르는 것(로그인, 방 목록 등)과 서버가 DB에 연결하는 것은 그룹 2부터 만들어집니다.
- 데이터베이스(PostgreSQL, Docker)는 루트 `docker-compose.yml`로 **개발용(`db`)·테스트용(`db-test`) 두 컨테이너**를 띄울 수 있는 상태까지 준비됐습니다(그룹 1, 기능 ④). `docker compose up -d`로 실행하고, `docker compose down`으로 끕니다. 아직 NestJS와는 연결되어 있지 않습니다(Prisma 설치·스키마 작성은 다음 그룹에서 진행).

## 기술 스택 (과 이유)

| 영역 | 선택 | 이유 |
|---|---|---|
| 패키지 관리 | pnpm (워크스페이스) | 여러 앱(`apps/web`, `apps/api`)을 한 저장소에서 관리하되, 설치 속도가 빠르고 디스크를 아낌. 사용자가 이미 설치되어 있음(`docs/commands.md`) |
| 화면 | Next.js (App Router) + React + TypeScript | `docs/plan.md`에서 이미 결정됨 |
| 화면 꾸미기 | Tailwind CSS | `docs/plan.md`에서 이미 결정됨 (그룹 6에서 본격적으로 사용) |
| 서버 | NestJS + TypeScript | `docs/plan.md`에서 이미 결정됨 |
| 단위 테스트 | Vitest (화면·서버 공통) | 계획에는 "Vitest 또는 Jest"로 열려 있었는데, **사용자가 Vitest 하나로 통일하기로 결정**(2026-08-12). NestJS 기본 생성기가 까는 Jest 관련 설정·의존성은 모두 제거했습니다. |
| 코드 서식 | Prettier | `docs/plan.md`에서 이미 결정됨. **루트에 공용 설정 하나**(`.prettierrc.json`)만 두고, 각 앱은 이 설정을 그대로 따릅니다(개별 설정 파일 없음). |

## 계층 · 구성 요소

```
(프로젝트 루트) — pnpm 워크스페이스
├── apps/web   (Next.js, 포트 3000) — 화면
│   └── src/app/            App Router 페이지. 지금은 빈 화면(page.tsx) 하나뿐.
├── apps/api   (NestJS, 포트 3001) — 서버
│   └── src/                지금은 AppModule/AppController/AppService 뼈대 + 주소 두 개(GET / → "Hello World!", GET /health → {"status":"ok"})뿐.
└── docker-compose.yml       PostgreSQL 개발용(db, 호스트 포트 5432)·테스트용(db-test, 호스트 포트 5434) 컨테이너
                              (그룹 1, 기능 ④에서 추가. NestJS 연결·스키마는 다음 그룹에서 진행)
```

- 화면·서버 모두 **아직 도메인별 폴더(auth/user/room/message/common)를 만들지 않았습니다.** 지금은 각 프레임워크가 기본으로 만들어주는 뼈대 파일만 있고, 실제 도메인 코드는 그룹 2부터 이 뼈대 위에 `docs/directory-structure.md`가 안내하는 도메인별 폴더 구조로 추가됩니다.

## 외부 연동

- **구글 로그인**: 아직 연결 전 (그룹 2 예정). 서버 포트가 3001로 확정되어 있고, 구글 콘솔의 리디렉션 URI(`http://localhost:3001/auth/google/callback`)도 이미 이 포트를 가리키도록 등록되어 있습니다.
- **PostgreSQL**: `docker-compose.yml`로 컨테이너는 띄울 수 있지만(그룹 1, 기능 ④), NestJS 서버와는 **아직 연결되어 있지 않습니다.** Prisma 설치·스키마 작성·서버 연결은 다음 그룹(그룹 2 이후, 실제 도메인 데이터를 다루기 시작할 때)에서 진행합니다.

## 핵심 결정과 근거

1. **화면 포트 3000 / 서버 포트 3001 고정.** 구글 콘솔에 이미 이 두 주소가 등록되어 있어 바꾸면 구글 로그인이 깨집니다(`docs/project-overview.md` 제약사항).
2. **Next.js는 `create-next-app`의 `--empty` 템플릿으로 생성**해, 화면 디자인이 전혀 없는 진짜 "빈 화면" 상태로 시작합니다. 디자인은 그룹 6에서 입힙니다.
3. **NestJS 기본 Jest 설정을 통째로 Vitest로 교체**했습니다 (jest·ts-jest·@types/jest 의존성 삭제, `jest` 설정 블록·`test/jest-e2e.json`·`test/app.e2e-spec.ts` 삭제). 화면·서버가 같은 테스트 도구를 쓰면 배우고 유지보수하기 쉽습니다.
4. **Prettier 설정은 루트에 하나만** 둡니다. `apps/api`가 기본으로 만든 `.prettierrc`는 지웠고, Prettier는 파일 위치에서 가장 가까운 설정 파일을 찾아 올라가는 방식이라 루트 설정이 두 앱 모두에 자연스럽게 적용됩니다.
5. **Prettier 서식 정리 대상에서 `docs/`는 뺐습니다.** Prettier의 markdown 서식 규칙이 "13~20시간"처럼 물결표(~) 하나가 들어간 글을 취소선 기호(~~)로 잘못 바꿔버리는 부작용을 발견해서(`.prettierignore` 참고), 코드(`apps/` 등)만 서식 정리 대상으로 삼습니다.
6. **Next.js 타입 검사가 `.next/types`(자동 생성 타입)를 필요로 해서**, `apps/web`의 `typecheck` 스크립트는 `next typegen && tsc --noEmit` 순서로 실행하도록 만들었습니다. 이렇게 해야 이 폴더를 처음 받은 사람(또는 CI)도 별도 준비 없이 타입 검사를 바로 돌릴 수 있습니다.
7. **라이선스 예외 있음**: Next.js가 자동으로 끌고 오는 `@img/sharp-win32-x64`는 `Apache-2.0 AND LGPL-3.0-or-later`입니다. 배포하지 않고 `node_modules/`도 공개 저장소에 올라가지 않는다는 근거로 그대로 두기로 사용자가 결정했습니다. 자세한 근거·재확인 조건은 `docs/plan.md`의 "사용할 도구와 라이선스 → 라이선스 예외 기록 (2026-08-12)" 참고.
8. **Next.js 16.3의 `AGENTS.md`/`CLAUDE.md` 자동 생성을 껐습니다** (2026-08-12, tester가 그룹 1 기능 ③ 검증 중 발견).
   - **무엇이 문제였나**: `next dev`를 실행할 때마다 `apps/web/AGENTS.md`(678바이트)·`apps/web/CLAUDE.md`(11바이트)가 자동으로 (다시) 생성됨. `AGENTS.md` 안에 "이 Next.js는 학습 데이터와 다르니 `node_modules/next/dist/docs/`를 먼저 읽어라"는 안내 블록이 들어 있고, 파일 자체가 "이 블록은 `next dev`가 다시 써넣는다"고 밝히고 있었음.
   - **원인 조사**: `apps/web/node_modules/next/dist/server/lib/app-info-log.js`의 `ensureAgentRulesForDev()`가 `next/dist/telemetry/agent-name.js` → `next/dist/compiled/@vercel/detect-agent/index.js`의 `determineAgent()`를 호출함. 이 함수는 `process.env.CLAUDECODE` 등 여러 AI 에이전트용 환경변수를 검사해 "AI 코딩 에이전트가 실행 중"으로 판단하면 파일을 씀. Claude Code(본 도구)가 `next dev`의 부모 프로세스라서 `CLAUDECODE` 환경변수가 자식 프로세스에 그대로 상속되어 매번 감지·재생성됨.
   - **공식 끄는 방법 발견**: `apps/web/node_modules/next/dist/docs/01-app/02-guides/ai-agents.md`(Next.js 16.3+ 번들 공식 문서)의 "Opting out" 절에 `next.config.ts`에서 `agentRules: false`를 설정하면 끌 수 있다고 명시되어 있음. 실제 동작도 `apps/web/node_modules/next/dist/server/lib/start-server.js`에서 `if (initResult.agentRules !== false) { ... ensureAgentRulesForDev(dir) ... }` 형태로 이 값 하나로 자동 생성 로직 전체를 건너뛰도록 되어 있고, `config-schema.js`에도 `agentRules: z.boolean().optional()`로 정식 등록되어 있어 안전하게 쓸 수 있는 공식 옵션임을 확인함.
   - **적용**: `apps/web/next.config.ts`에 `agentRules: false`를 추가. 환경변수나 `.env`는 건드리지 않았고(사용자의 실제 키가 든 `.env`는 열지 않음), `node_modules` 안 파일도 수정하지 않았음(순정 상태 유지).
   - **검증**: `AGENTS.md`·`CLAUDE.md` 삭제 → `pnpm dev:web`으로 `next dev` 실제 실행 → `curl http://localhost:3000/`가 200 응답 → 두 파일이 **다시 생기지 않음**을 확인(터미널에도 "Generated ..." 로그가 찍히지 않음) → 서버 종료 후 `tasklist /FI "IMAGENAME eq node.exe"`로 프로세스 0개 확인.
9. **Docker PostgreSQL: 개발용(`db`)·테스트용(`db-test`) 컨테이너 2개, 이미지 버전 `postgres:16.14-alpine`으로 고정** (그룹 1, 기능 ④, 2026-08-12).
   - **버전 고정**: `latest` 태그는 나중에 이미지가 갑자기 바뀌면 재현이 안 되므로 금지. `postgres:16.14-alpine`으로 정확한 버전을 고정했습니다(Docker Hub에 존재함을 `docker manifest inspect`로 확인 후 선택).
   - **비밀값은 `docker-compose.yml`에 직접 적지 않고 전부 `${POSTGRES_USER}` 같은 환경변수 참조로 씀**: 이 파일은 공개 GitHub 저장소에 그대로 올라가므로(`.gitignore`로 막히지 않음), 실제 계정·비밀번호는 `.env`(git 추적 제외)에서만 읽어옵니다. `.env.example`에 새 항목(`POSTGRES_USER`·`POSTGRES_PASSWORD`·`POSTGRES_DB`·`POSTGRES_DB_TEST`·`DATABASE_URL`·`DATABASE_URL_TEST`)을 값 없이 추가했습니다.
   - **데이터 보존은 호스트 폴더 바인드 마운트**: 개발용은 `./postgres-data`, 테스트용은 `./.docker-data/db-test`에 저장합니다. 둘 다 `.gitignore`에 이미 있던 `postgres-data/`·`.docker-data/` 패턴과 정확히 일치해 별도로 `.gitignore`를 고칠 필요가 없었습니다.
   - **healthcheck**: `pg_isready`로 "컨테이너가 켜졌다"가 아니라 "DB가 실제로 접속·질의를 받을 준비가 됐다"를 확인하도록 했습니다.
   - **포트: 개발용 5432 / 테스트용 5434로 확정** (원래 테스트용은 5433을 예정했으나, 검증 중 이 개발 컴퓨터에 이미 다른(무관한) 프로젝트의 컨테이너가 호스트 포트 5433을 쓰고 있어 실제로 `docker compose up`이 "port is already allocated" 오류로 실패하는 것을 확인했습니다. 이 프로젝트의 3000·3001 포트와는 겹치지 않으며, 5433을 5434로만 바꿔 해결했습니다). 관련 기록은 `docs/commands.md`의 비밀값 표 참고.
   - **검증**: `docker compose up -d` → 두 컨테이너 모두 `health: starting` → `healthy`로 전환 확인(`docker compose ps`) → 컨테이너 안에서 `psql -U chatapp -c "SELECT 1;"`로 개발용·테스트용 각각 실제 접속 확인 → 개발 DB에만 임시 테이블(`temp_separation_check`)을 만들고 테스트 DB에는 없음을 확인해 **두 DB가 진짜로 분리되어 있음**을 검증한 뒤 임시 테이블 삭제 → `docker compose down`으로 정리(컨테이너·네트워크 삭제, `-v`를 쓰지 않아 볼륨/데이터 폴더는 남김).
