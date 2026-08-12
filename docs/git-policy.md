# git 브랜치 정책 — Git Flow

> 이 프로젝트는 git을 **사용합니다.** 브랜치 모델은 **Git Flow** 를 따릅니다.
> coder(브랜치 만들 때)·reviewer(커밋·병합할 때)가 참고합니다.

## 브랜치 종류
- **main** — 출시(배포)된 코드만 둡니다. **직접 커밋 금지.** release·hotfix만 병합됩니다.
- **develop** — 개발 통합 브랜치. 완성된 기능이 모입니다. **직접 커밋 금지.**
- **feature/<계획이름>** — 새 기능(및 개발 중 버그 수정). `develop`에서 갈라져, 검토 통과 후 `develop`으로 병합.
- **release/<버전>** — 출시 준비. `develop`에서 갈라져 `main`과 `develop`에 병합. (출시할 때만)
- **hotfix/<이름>** — 긴급 수정. `main`에서 갈라져 `main`과 `develop`에 병합. (긴급할 때만)

> 참고: 이번 프로젝트는 **인터넷에 배포하지 않습니다.** 그래서 `release`·`hotfix` 브랜치는 실제로는 쓸 일이 거의 없습니다.
> 다만 Git Flow 전체를 익히는 것도 연습이므로, 구조는 그대로 두고 **평소에는 `develop` ↔ `feature/...` 만 씁니다.**
> "완성했다" 싶을 때 한 번 `develop` → `main` 으로 병합해 보는 것으로 충분합니다.

## 흐름
1. **기능 개발·버그 수정** (매 계획마다 — coder·reviewer가 자동):
   `develop` → `feature/<계획>` 만들어 작업 → 검토 통과 후 `develop`에 병합
2. **출시** (완성 시점에 한 번, 필요 시 사람이 진행):
   `develop` → `main` 에 병합
3. **긴급 수정** (긴급할 때만):
   `main` → `hotfix/<이름>` → `main`·`develop`에 병합

## 기본값
- 개발 통합 브랜치: `develop`
- 배포 브랜치: `main`
- 병합 방식: **PR(풀 리퀘스트)로 진행**, **일반 머지 (`--no-ff`, 병합 커밋을 남기는 방식)**
  > **2026-08-12 변경**: 원래는 "스쿼시(squash) 병합 — 커밋 기록을 깔끔하게"였는데 **사용자가 일반 머지로 바꿨습니다.**
  > **이유**: 스쿼시는 feature 브랜치의 커밋 여러 개를 **하나로 뭉쳐서** `develop`에 넣습니다. 그러면 핵심 규칙 ⑫("커밋은 기능 단위로")를 지켜 기능마다 따로 커밋해 놔도, `develop` 기록에는 뭉쳐진 커밋 하나만 남아 **기능 단위가 사라집니다.** 일반 머지(`--no-ff`)를 쓰면 기능 단위 커밋이 `develop` 기록에 하나하나 그대로 남습니다.
  > **실제 명령**: `gh pr merge --merge` (⛔ `--squash` 는 쓰지 않습니다)
- 커밋 메시지 규칙: `[도메인] 한 일 요약` (예: `[room] 방 만들기 화면 추가`)
- 브랜치 이름: **작업 그룹 단위**로 만듭니다 — `feature/그룹1-프로젝트-뼈대`, `feature/그룹2-...` 처럼. (2026-08-12 사용자 결정: 그룹 하나가 끝날 때마다 PR 하나로 병합해 Git Flow를 연습합니다.)

## 원격 저장소 (git 호스트)
- 호스트: **GitHub**
- 저장소: **생성 완료 (공개 / public)** (2026-08-12)
- 저장소 이름: `chat-app-codex`
- 저장소 주소(remote): `https://github.com/itto3o/chat-app-codex`
- MR/PR 도구: GitHub CLI (`gh` 2.96.0)
- **인증 상태: ✅ 로그인 완료 (계정 `itto3o`, 2026-08-11 확인)**
  - 확인 결과: `Logged in to github.com account itto3o (keyring)` / Active account: true
  - Git 통신 방식: `https`
  - 토큰 권한: `gist`, `read:org`, **`repo`** → **저장소 만들기·푸시·PR 모두 가능**

## 현재 로컬 git 상태
- git 버전: 2.44.0.windows.1 (설치됨, 2026-08-11 확인)
- `user.name`: `itto3o`
- `user.email`: `208ehd@naver.com`
  > 사용자가 **"이대로 괜찮다"** 고 확인했습니다. 공개(public) 저장소이므로 커밋에 이 이름·이메일이 누구에게나 보입니다.
- 작업 폴더: **`git init -b main` 완료** (2026-08-12), `origin`(`https://github.com/itto3o/chat-app-codex`) 연결됨.
- **2026-08-12 갱신**: 커밋이 없던 상태(unborn)는 끝났습니다. `main`·`develop`·`feature/그룹1-프로젝트-뼈대` 세 브랜치가 모두 만들어져 GitHub에 올라가 있습니다. 자세한 내용은 아래 "저장소 부트스트랩 — 실제로 한 절차"와 "현재 브랜치 상태" 참고.

## 올리지 말아야 할 것 (.gitignore 에 반드시 포함)
공개 저장소이므로 특히 중요합니다. 그룹 1에서 만듭니다.
- `.env`, `.env.local` 등 **비밀값 파일** (구글 클라이언트 보안 비밀, DB 비밀번호, 토큰 서명 키)
  - **`.env`로 끝나는 파일도 포함** (`*.env` — 예: `secrets.env`, `db-password.env`). 처음엔 ".env로 시작"하는 이름만 막았는데, 퍼즈 테스트(P2, 2026-08-12)에서 ".env로 끝나는" 이름은 그대로 새는 것을 찾아 범위를 넓혔습니다.
  - **이름에 `secret`·`credential`·`password`가 들어간 설정·데이터 파일**(`.json`/`.yml`/`.yaml`/`.txt`)과 **인증서·개인키 파일**(`.pem`/`.key`/`.p12`/`.pfx`/`.jks`)도 함께 막습니다. 단, `.ts`/`.js` 같은 소스 코드 확장자는 뺐습니다 — `secret.service.ts`처럼 정상 코드 파일까지 git에서 숨겨지는 부작용을 막기 위해서입니다.
- `node_modules/`
- 빌드 결과물: `.next/`, `dist/`
- 데이터베이스 데이터 폴더
- **`*.stackdump`** — 작업 폴더에 `bash.exe.stackdump` 파일이 있습니다. 명령 실행 중 생긴 찌꺼기 파일이라 올리지 않습니다.
- **`.npmrc`** — npm 로그인 토큰이 담길 수 있는 설정 파일이라 미리 막습니다 (P3 권고 반영, tester, 2026-08-12).

> **`*.crt` 재검토 메모**: 지금은 로컬 http만 쓰므로 인증서 파일(`*.crt`)은 제외 목록에 넣지 않았습니다. 나중에 로컬 HTTPS(mkcert 등)를 쓰게 되면 `*.crt` 추가를 재검토하세요. (tester 권고, 2026-08-12)

## 저장소 부트스트랩 — 실제로 한 절차 (2026-08-12, reviewer 실행 완료)

> ⚠️ **이 절 전체를 2026-08-12에 다시 썼습니다.** 원래 여기 적혀 있던 절차는 **틀렸습니다.**
> 틀린 부분: "루트 커밋에 그룹 1에서 만든 파일들(`.gitignore`, 골격, Docker 설정 등)을 담아서 `main`에 만든다"고 되어 있었는데, 그러면 **작업물이 `main`에 직접 들어갑니다.** 이건 핵심 규칙 ⑦("기본 브랜치에 직접 커밋 금지")과 이 문서 맨 위의 "main — 직접 커밋 금지" 규칙을 정면으로 어깁니다.
> 사용자가 이를 바로잡아 아래 절차로 확정했습니다 (2026-08-12).

### 풀어야 했던 문제
git은 **커밋이 하나도 없는 상태에서는 브랜치를 만들 수 없습니다.** 브랜치는 "커밋을 가리키는 이름표"라서 가리킬 커밋이 있어야 하기 때문입니다. 그런데 `main`에는 작업물을 직접 커밋하면 안 됩니다. 여기서 규칙이 충돌합니다.

### 해결: `main`에는 **빈 커밋 하나만** 둡니다
`git commit --allow-empty` 는 **파일을 하나도 담지 않은 커밋**을 만듭니다. 이렇게 하면 브랜치를 만들 수 있는 "가리킬 대상"이 생기면서도, **작업물은 `main`에 하나도 들어가지 않습니다.** 규칙 ⑦을 지키면서 문제를 푸는 방법입니다.

### 실제로 실행한 명령 (순서대로)
| # | 명령 | 결과 |
|---|---|---|
| 0 | (coder가 미리 해둠) `git init -b main`, `user.name`/`user.email` 설정, GitHub 공개 저장소 생성, `origin` 연결 | 커밋 0개 상태 |
| 1 | `git commit --allow-empty -m "[chore] 저장소 초기화"` | `main` 생성 (`62dca09`) — **파일 0개** |
| 2 | `git branch develop` | `develop` 생성 (`main`에서 분기) |
| 3 | `git switch develop` → `git switch -c feature/그룹1-프로젝트-뼈대` | 작업 브랜치 생성 (**`develop`에서** 분기) |
| 4 | 작업 브랜치에서 **기능 단위로 나눠 커밋** (규칙 ⑫) | 아래 "현재 브랜치 상태" 참고 |
| 5 | `git push -u origin main develop feature/그룹1-프로젝트-뼈대` | 셋 다 GitHub에 올림 |
| 6 | `gh pr create --base develop --head feature/그룹1-프로젝트-뼈대` → `gh pr merge --merge` | PR로 `develop`에 병합 (⛔ `--squash` 안 씀) |

- **각 커밋 직전마다** `git status --porcelain` 과 `git diff --cached --name-only` 로 `.env`·`node_modules/`·`postgres-data/`·`.docker-data/`·`.next/`·`dist/` 가 섞여 들어가지 않았는지 확인했습니다. 공개 저장소라 한 번 올라가면 되돌리기 어렵기 때문입니다.
- ⛔ **`develop` → `main` 병합은 아직 하지 않았습니다.** 모든 그룹(1~6)이 끝난 뒤 마지막에 한 번만 합니다 (이 문서 "흐름" 2번).

### 다음 그룹부터 쓸 절차 (그룹 2~6)
부트스트랩은 한 번뿐이니 다음부터는 이것만 반복하면 됩니다.
1. `git switch develop` → `git switch -c feature/그룹N-<이름>`
2. 기능 단위로 커밋 (`[도메인] 한 일 요약`)
3. 검토 통과 후 `git push -u origin feature/그룹N-<이름>`
4. `gh pr create --base develop` → `gh pr merge --merge` (⛔ `--squash` 금지)

## 현재 브랜치 상태 (2026-08-12, 그룹 1 병합 직후)

| 브랜치 | 무엇이 들어 있나 |
|---|---|
| `main` | **빈 커밋 하나뿐** (`[chore] 저장소 초기화`). 작업물 없음. 출시할 때만 `develop`을 병합합니다. |
| `develop` | 그룹 1 결과물 전부. `feature/그룹1-프로젝트-뼈대`를 **일반 머지(`--no-ff`)** 로 병합해, 아래 기능 단위 커밋 5개가 하나하나 그대로 남아 있습니다. |
| `feature/그룹1-프로젝트-뼈대` | 그룹 1 작업 브랜치. **병합 후에도 지우지 않고 남겨 뒀습니다** (`--delete-branch` 안 씀 — 기록을 남겨 나중에 되짚어 보기 위해). |

**`feature/그룹1-프로젝트-뼈대` 의 기능 단위 커밋 5개** (규칙 ⑫ — 그룹 1은 인프라 작업이라 `auth`·`user`·`room`·`message`·`common` 어느 도메인에도 안 맞아 도메인 자리에 `[chore]`(잡일)를 썼습니다):

| # | 커밋 | 담은 것 | 계획 항목 |
|---|---|---|---|
| 1 | `[chore] 비밀값·불필요한 파일이 git에 올라가지 않도록 .gitignore 와 .env.example 추가` | `.gitignore`, `.env.example` | 기능 ② |
| 2 | `[chore] pnpm 워크스페이스와 화면(Next.js)·서버(NestJS) 골격 만들기` | `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `.prettierrc.json`, `.prettierignore`, `apps/` | 기능 ③ |
| 3 | `[chore] Docker 로 PostgreSQL 개발용·테스트용 두 개 띄우는 설정 추가` | `docker-compose.yml` | 기능 ④ |
| 4 | `[chore] 이 프로젝트의 라이선스를 MIT 로 정하고 LICENSE 파일 추가` | `LICENSE` | 검토 P3-4 |
| 5 | `[chore] 그룹 1 작업 문서 정리 — 명령·구조·라이선스 기록을 실제 코드에 맞춤` | `docs/` 전체 | 기능 ①·⑤ + 검토 문서 수정 |

> 커밋 2의 세 `package.json` 안에 있는 `"license": "MIT"` 값은 사실 커밋 4(P3-4)의 결정 결과입니다. 파일 자체는 기능 ③에서 만든 것이라 파일 단위로 나누다 보니 앞 커밋에 함께 들어갔습니다. (모든 파일이 새 파일이라 한 파일을 기능별로 쪼갤 수 없었습니다.)
