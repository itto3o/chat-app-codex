// tester가 추가한 검증용 테스트입니다.
// coder가 만든 기존 예시 테스트(src/example.test.ts)는 "1 + 1 = 2" 수준의
// 스캐폴딩 확인용이라, 실제로 만들어진 첫 화면(page.tsx)은 검증하지 않았습니다.
//
// 이 화면 프로젝트에는 @testing-library/react 같은 DOM 렌더링 테스트 도구가
// 설치되어 있지 않습니다 (plan.md의 허용 도구 표에도 없음). 사용자 승인 없이
// 새 패키지를 설치하지 않기 위해, 여기서는 새 패키지 설치 없이 확인할 수 있는
// 범위로 — Home 컴포넌트 함수를 직접 호출해 반환되는 React 엘리먼트(가상 DOM
// 객체)의 구조를 검사하는 방식으로 "Hello world!"가 실제로 렌더링되는지 확인합니다.
import { describe, expect, it } from 'vitest';
import type { ReactElement } from 'react';
import Home from './page';

describe('Home (첫 화면)', () => {
  it('<main> 안의 <div>에 "Hello world!" 문구가 들어있습니다', () => {
    const element = Home() as ReactElement<{ children: ReactElement<{ children: string }> }>;

    expect(element.type).toBe('main');

    const child = element.props.children;
    expect(child.type).toBe('div');
    expect(child.props.children).toBe('Hello world!');
  });

  it('빈 문자열이나 다른 문구가 아니라 정확히 "Hello world!" 입니다 (오타·빈 화면 방지)', () => {
    const element = Home() as ReactElement<{ children: ReactElement<{ children: string }> }>;
    const text = element.props.children.props.children;

    expect(text).not.toBe('');
    expect(text).toBe('Hello world!');
  });
});
