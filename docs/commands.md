# 빌드 · 테스트 · 실행 · 환경

> 이 프로젝트의 명령과 환경을 적는 곳입니다. AI(특히 coder · tester)가 참고합니다.
> **환경은 확정됐고, 구체적인 명령은 그룹 1(프로젝트 뼈대)에서 모두 채웠습니다.** (2026-08-12, 기능 ⑤)
> 그룹 1 검토(reviewer, 2026-08-12)에서 명령을 실제로 한 번씩 다시 실행해 이 문서와 같은지 확인했습니다.

## 환경 (이 프로젝트가 도는 바탕)
- 언어·런타임: **TypeScript / Node.js v22.20.0** (설치 확인됨)
- 패키지 관리: **pnpm 10.33.0** (설치 확인됨) — npm 10.9.3도 사용 가능
- 화면: **Next.js** (React)
- 서버: **NestJS** + WebSocket
- 데이터베이스: **PostgreSQL — Docker 컨테이너로 실행** (Docker 28.3.0, 데몬 실행 중 확인됨)
- **실행 위치: 내 컴퓨터(Windows 11)에서만.** 인터넷에 배포하지 않습니다.
- 로컬에 `psql`은 없음 → DB 접속은 Docker 컨테이너 안에서 실행

## 설치 (필요한 것 준비)

> 저장소 루트(`chat-app-codex` 폴더)에서 실행합니다.

1. `pnpm install`
   - 화면(`apps/web`)·서버(`apps/api`) 두 프로젝트의 필요한 것들을 한 번에 설치합니다 (pnpm 워크스페이스).
   - 이미 설치되어 있으면 "Already up to date"만 뜨고 금방 끝납니다.
2. `.env` 파일이 아직 없다면 `.env.example`을 복사해 `.env`를 만들고, **아래 "비밀값 (.env)" 표**를 보며 실제 값을 채웁니다.
   - 이미 이 저장소를 받은 상태라면(coder가 그룹 1에서 미리 만들어 둠) 이 단계는 건너뛰어도 됩니다.

## 실행 (앱/서버 켜기)

> 처음 시작하는 사람이 그대로 따라 하면 됩니다. **①·②는 한 번, ③·④는 각각 새 터미널 창(탭)에서 계속 켜둡니다.**

1. `pnpm install` (앞의 "설치" 단계 — 이미 했으면 생략)
2. `docker compose up -d` — 데이터베이스(PostgreSQL) 두 개를 백그라운드로 켭니다 (개발용 5432, 테스트용 5434).
   - 켜졌는지 확인: `docker compose ps` 를 실행해 STATUS 칸에 `healthy`가 뜰 때까지 몇 초 기다립니다. (`starting`이면 아직 준비 중)
3. **새 터미널 창**에서 `pnpm dev:api` — 서버(NestJS)를 켭니다. `http://localhost:3001` 에서 뜹니다.
4. **또 다른 새 터미널 창**에서 `pnpm dev:web` — 화면(Next.js)을 켭니다. `http://localhost:3000` 에서 뜹니다.
5. 브라우저에서 `http://localhost:3000` 을 엽니다. 서버가 잘 떠 있는지 궁금하면 `http://localhost:3001/health` 를 열어 `{"status":"ok"}` 가 보이는지 확인합니다.
6. **끄는 법** (반드시 실행 — 안 끄고 놔두면 다음에 켤 때 포트가 이미 쓰이고 있다는 오류가 나거나 테스트가 불안정해집니다)
   - 화면·서버 터미널 창에서 각각 `Ctrl + C` 로 종료합니다.
   - 데이터베이스는 `docker compose down` 으로 끕니다.
     - ⚠️ **`docker compose down -v` 는 절대 쓰지 않습니다.** `-v`를 붙이면 지금까지 쌓인 대화·방 데이터가 통째로 지워집니다. 그냥 `down`만 쓰면 데이터(`postgres-data/`, `.docker-data/`)는 그대로 남고 다음에 `up -d`로 다시 켜면 이어서 씁니다.
   - 다 끈 뒤 확인: `docker compose ps` 목록이 비어 있고, (Windows 기준) `tasklist /FI "IMAGENAME eq node.exe"` 결과에 이 프로젝트의 서버·화면 프로세스가 남아있지 않으면 정상입니다.

## 비밀값 (.env) — 절대 git에 올리지 않음
> GitHub **공개 저장소**를 쓰므로 특히 주의합니다. 실제 값은 사용자가 직접 넣습니다.

| 이름 | 무엇 | 누가 준비 |
|---|---|---|
| `GOOGLE_CLIENT_ID` | 구글 로그인 아이디 | 사용자 (발급 방법은 `plan.md` 부록) |
| `GOOGLE_CLIENT_SECRET` | 구글 로그인 비밀번호 | 사용자 |
| `GOOGLE_CALLBACK_URL` | 구글 로그인 성공 후 서버가 돌려받는 주소 (`http://localhost:3001/auth/google/callback`, **포트 3001 확정** — 구글 콘솔에 이미 등록됨) | coder가 기본값으로 채워둠 (`.env`, `.env.example`, 기능 ②에서 생성) |
| `POSTGRES_USER` | 개발용·테스트용 PostgreSQL 공통 접속 계정 이름 (`docker-compose.yml`의 `db`·`db-test` 서비스가 컨테이너를 만들 때 사용) | coder가 기본값(`chatapp`)으로 채워둠 (기능 ④) |
| `POSTGRES_PASSWORD` | 위 계정의 비밀번호 | coder가 무작위로 생성 (기능 ④) — 로컬 전용이라도 무작위 값을 씀 |
| `POSTGRES_DB` | 개발용 데이터베이스 이름 (`db` 서비스, 호스트 포트 5432) | coder가 기본값(`chatapp_dev`)으로 채워둠 (기능 ④) |
| `POSTGRES_DB_TEST` | 테스트용 데이터베이스 이름 (`db-test` 서비스, 호스트 포트 5434 — 개발 컴퓨터에 이미 다른 프로젝트가 5433을 쓰고 있어 5434로 정함) | coder가 기본값(`chatapp_test`)으로 채워둠 (기능 ④) |
| `DATABASE_URL` | 개발 서버(NestJS)가 연결할 개발용 데이터베이스 접속 주소 (`postgresql://[POSTGRES_USER]:[POSTGRES_PASSWORD]@localhost:5432/[POSTGRES_DB]`) | coder가 Docker 기본값으로 설정 (기능 ④) |
| `DATABASE_URL_TEST` | 자동 테스트가 연결할 테스트 전용 데이터베이스 접속 주소 (`postgresql://[POSTGRES_USER]:[POSTGRES_PASSWORD]@localhost:5434/[POSTGRES_DB_TEST]`) — 개발 데이터와 섞이지 않도록 분리 | coder가 Docker 기본값으로 설정 (기능 ④) |
| `JWT_SECRET` | 출입증 서명에 쓰는 비밀 문자열 | coder가 무작위로 생성 — **아직 없음. 구글 로그인을 만드는 그룹 2에서 추가할 예정**입니다 (`.env.example` 맨 아래에도 같은 안내가 있습니다) |

> **서버(NestJS) 포트는 3001로 확정** (2026-08-12) — `GOOGLE_CALLBACK_URL`이 이 포트를 가리키도록 이미 구글 콘솔에 등록되어 있어, 기능 ③(Next.js/NestJS 골격) 구현 시 이 포트를 반드시 지켜야 합니다. 자세한 내용은 `docs/project-overview.md`의 "제약사항" 참고.
> **PostgreSQL 컨테이너 포트: 개발용 5432 / 테스트용 5434로 확정** (2026-08-12, 기능 ④) — 원래 테스트용은 5433을 쓰려고 했으나, 개발 컴퓨터에 이미 다른(무관한) 프로젝트의 컨테이너가 5433을 쓰고 있어 충돌이 나서 5434로 정했습니다. 자세한 내용은 `docs/architecture.md`의 "핵심 결정과 근거" 참고.

## 테스트 실행

- 단위 테스트(화면·서버 전체): 저장소 루트에서 `pnpm test`
  - 내부적으로 화면(`apps/web`)·서버(`apps/api`) 각 워크스페이스에서 `vitest run`을 실행합니다.
  - 특정 앱만 돌리고 싶으면 `pnpm --filter web test` 또는 `pnpm --filter api test`.
- **테스트용 데이터베이스(포트 5434) 사용법**: 지금(그룹 1) 단계는 서버가 아직 데이터베이스에 연결되어 있지 않아(Prisma 미설치), 단위 테스트가 DB를 전혀 쓰지 않습니다. 그룹 2 이후 서버가 실제로 DB를 쓰는 기능(로그인·방·메시지 등)의 테스트를 추가하면, 그 테스트는 `.env`의 `DATABASE_URL_TEST`(포트 5434, `docker-compose.yml`의 `db-test` 서비스)에 접속해 개발용 데이터(포트 5432)와 섞이지 않게 합니다. 그때는 테스트 실행 전에 `docker compose up -d db-test`로 테스트용 DB만 따로 켜둘 수 있습니다.
- **화면 테스트(E2E, Playwright): 아직 설치 안 함.** `docs/plan.md`의 "사용할 도구와 라이선스" 표에 도구로만 정해 두었고, 실제 설치·실행 명령은 로그인·방 만들기 같은 실제 기능이 만들어지는 **그룹 2 이후에 도입할 예정**입니다.

## 테스트 방식 (도구·유형)
- 단위 테스트: **Vitest** (MIT) — 화면·서버 공통. (계획에는 "Vitest 또는 Jest"로 열려 있었으나, 그룹 1 기능 ③에서 **Vitest로 통일** 확정. NestJS 기본 Jest 설정·의존성은 삭제함. 자세한 내용은 `docs/architecture.md` 참고)
- 화면 테스트(E2E): **Playwright** (Apache-2.0, 예정) — 로그인·방 만들기·실시간 대화 흐름 확인. **아직 설치 안 함** — 위 "테스트 실행" 참고
- 실시간 확인은 **브라우저 창 2개**를 띄워 서로 메시지가 오가는지 검사

## 테스트 환경
- 테스트용 PostgreSQL은 **Docker 컨테이너**로 따로 띄워, 실제 개발 데이터와 섞이지 않게 합니다.

## 코드 서식 정리 (포맷)

- 저장소 루트에서 `pnpm format` (내부적으로 `prettier --write .` 실행)
- **Prettier**(MIT)를 씁니다. 코드(`apps/web`, `apps/api` 등)만 정리하고, **`docs/`(작업 문서)는 정리 대상에서 뺐습니다** — Prettier의 markdown 규칙이 "13~20시간"처럼 물결표(~)가 들어간 문장을 취소선 기호로 잘못 바꾸는 부작용이 있어서입니다 (`.prettierignore` 참고).

## 유형 검사 (타입 체크)

- 저장소 루트에서 `pnpm typecheck`
- 내부적으로 화면(`apps/web`)·서버(`apps/api`) 각 워크스페이스의 `typecheck` 스크립트를 실행합니다.
  - 화면: `next typegen && tsc --noEmit` (Next.js 라우트 타입을 먼저 만든 뒤 검사)
  - 서버: `tsc --noEmit -p tsconfig.json`

## 빌드 (배포용 만들기)
- **이번 범위 밖.** 인터넷에 배포하지 않으므로 배포용 빌드는 만들지 않습니다.
- 다만 문법·타입 오류를 잡기 위해 빌드 명령 자체는 그룹 1에서 준비해 둘 수 있습니다.
