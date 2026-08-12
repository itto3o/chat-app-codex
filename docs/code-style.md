# 코딩 스타일

> "코드를 어떻게 짜는가"를 적는 곳입니다. (실행 명령·환경은 commands.md 에)
> coder가 규칙을 정할 때마다 여기에 채워, 다음 작업에서도 일관성을 지킵니다.
> 정한 것만 적으세요. 비어 있으면 그 언어의 흔한 관례를 따릅니다.
> 그룹 1, 기능 ③(Next.js/NestJS 골격 만들기)에서 처음 채웠습니다. (2026-08-12)

## 이름 짓는 방식 (변수·함수·파일)
> **함수·변수 이름에는 약어를 쓰지 않습니다. 뜻이 바로 드러나는 이름을 씁니다.** (예: usrNm 대신 userName, calcTot 대신 calculateTotal)

- 변수·함수: `camelCase` (예: `getHealth`)
- 클래스·React 컴포넌트: `PascalCase` (예: `AppController`)
- 파일 이름: 프레임워크 관례를 따릅니다.
  - 화면(Next.js): App Router가 정한 이름(`page.tsx`, `layout.tsx`)은 그대로 두고, 그 외 파일은 `kebab-case` 또는 컴포넌트면 `PascalCase.tsx`
  - 서버(NestJS): Nest 관례인 `이름.역할.ts` (예: `app.controller.ts`, `app.service.ts`)
- 테스트 파일: 화면은 `이름.test.ts`, 서버는 Nest 관례인 `이름.spec.ts`

## 들여쓰기·서식
- **Prettier**로 자동 정리합니다 (직접 맞추지 않음). 설정은 저장소 루트의 `.prettierrc.json` 하나만 씁니다 (화면·서버 공통).
  - `singleQuote: true` (따옴표는 작은따옴표)
  - `trailingComma: "all"` (여러 줄일 때 마지막 항목 뒤에도 쉼표)
  - `printWidth: 100`
  - `semi: true` (문장 끝에 세미콜론)
- `docs/`(작업 문서, markdown)는 Prettier 대상에서 **뺐습니다.** Prettier의 markdown 서식 규칙이 "13~20시간"처럼 물결표(~) 하나가 들어간 문장을 취소선 기호(~~)로 잘못 바꿔버리는 부작용이 있어서입니다 (`.prettierignore` 참고).
- 서식 정리 명령: 루트에서 `pnpm format` (내부적으로 `prettier --write .` 실행, `.prettierignore`가 제외 대상을 정함)

## 폴더·모듈 구성 원칙
> 코드를 어떤 기준으로 나누는지 적습니다. 폴더 구조는 `directory-structure.md` 를 참고합니다.

- **도메인(기능 영역)별로 폴더를 나눕니다** (`auth`·`user`·`room`·`message`·`common`) — `docs/domains.md`와 일치.
- 화면(`apps/web`)과 서버(`apps/api`)는 **완전히 분리된 두 프로젝트**입니다. 코드를 공유하지 않고, 항상 네트워크 요청(HTTP/WebSocket)으로만 통신합니다.
- 지금(기능 ③) 단계는 화면·서버 모두 프레임워크가 기본으로 만든 뼈대 파일만 있고, 도메인 폴더는 아직 없습니다. 도메인 코드는 그룹 2부터 추가되며, 그때부터 위 규칙을 실제로 적용합니다.

## 주요 패키지·라이브러리
> 허용적 오픈소스(MIT·Apache 등)만 사용합니다. 유료·독점·GPL(카피레프트)은 피합니다.

- `docs/plan.md`의 "사용할 도구와 라이선스" 표를 따릅니다. 표에 없는 새 라이브러리를 **직접** 추가하려면 먼저 멈추고 보고합니다.
- 지금까지 **직접 고른** 것 (모두 표에 있던 도구):
  - 화면: Next.js, React, Tailwind CSS, Vitest (MIT)
  - 서버: NestJS, Vitest (MIT)
  - 공통: Prettier (MIT)
- 위 도구를 깔면 **골격 생성기(`create-next-app`·`nest new`)가 자동으로 함께 넣는 것들**도 있습니다 (ESLint, supertest, ts-node 등). 우리가 고른 게 아니고 라이선스는 전부 허용적이라 그대로 씁니다. 목록과 근거는 `docs/plan.md`의 **"표에 없지만 실제로 깔린 도구 (자동 설치)"** 참고. (2026-08-12 그룹 1 검토에서 정리)
- 자동으로 딸려 온 것 중 **카피레프트 4개**(`@img/sharp-win32-x64` · `axe-core` · `lightningcss` · `lightningcss-win32-x64-msvc`)는 사용자가 근거를 남기고 예외로 허용했습니다. `docs/plan.md`의 **"라이선스 예외 기록"** 참고 — 특히 **그 패키지들의 파일 자체를 고치면 안 된다**는 조건이 붙어 있습니다.

## 에러 처리 방식

(아직 정하지 않음 — 실제 기능(로그인·방·메시지 등) 코드를 만들 때 정합니다)
