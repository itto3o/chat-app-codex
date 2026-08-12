// 이 파일은 화면(web) 골격에서 Vitest가 실제로 도는지 확인하기 위한
// 아주 간단한 예시 테스트입니다. 실제 기능 테스트는 각 도메인 기능을
// 만들 때 그 옆에 추가합니다.
import { describe, expect, it } from 'vitest';

describe('스캐폴딩 확인용 예시 테스트', () => {
  it('간단한 계산이 올바르게 동작합니다', () => {
    expect(1 + 1).toBe(2);
  });
});
