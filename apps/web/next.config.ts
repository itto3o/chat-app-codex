import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // `next dev`가 실행될 때마다 AGENTS.md / CLAUDE.md를 자동 생성하는 기능을 끕니다.
  // (Next.js 16.3+ 공식 옵션. node_modules/next/dist/server/lib/start-server.js에서
  //  `if (initResult.agentRules !== false)` 조건으로 확인함. 자세한 내용은
  //  docs/architecture.md의 "핵심 결정과 근거" 8번 참고)
  agentRules: false,
};

export default nextConfig;
