<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# 홍은서 포트폴리오 웹사이트 구축 가이드라인

본 문서는 향후 AI Agent가 포트폴리오 웹사이트를 유지보수하고 확장할 때 일관된 UI/UX 및 코드 품질을 유지하기 위한 핵심 규칙을 정의합니다. 코드를 수정하거나 새로운 기능을 추가할 때 반드시 이 가이드라인을 준수하십시오.

## 1. 디자인 시스템 (Design System)
본 프로젝트는 철저하게 `DESIGN.md`에 명시된 **Apple 디자인 가이드라인**을 따릅니다. 임의로 스타일을 추가하거나 변경하지 마십시오.

*   **Color Palette:**
    *   **Interactive (Primary):** 모든 클릭 가능한 요소(버튼, 링크, 활성화 상태)는 오직 **Apple Blue(`#0071e3`)** 하나만 사용합니다.
    *   **Backgrounds:** 시네마틱한 리듬감을 위해 섹션 배경은 **Pure Black(`#000000`)** 과 **Light Gray(`#f5f5f7`)** 를 교차하여 사용합니다.
    *   **Surfaces:** Dark 모드 카드 표면은 `#272729`, Light 모드 카드 표면은 `#ffffff`를 사용합니다.
*   **Typography:**
    *   `SF Pro Display` (큰 제목, 20px 이상) 및 `SF Pro Text` (본문, 19px 이하) 폰트를 사용합니다.
    *   행간(Line-height)은 제목의 경우 매우 타이트하게(예: 1.07 ~ 1.14), 자간(Tracking)은 마이너스 값(예: -0.28px)을 적용하여 임팩트를 줍니다.
*   **Shape & Elevation:**
    *   **Buttons:** 주요 CTA 버튼은 항상 **Pill 형태 (border-radius: 980px)** 를 사용합니다.
    *   **Cards:** 카드 컴포넌트는 `border-radius: 28px`와 지정된 그림자(`rgba(0,0,0,0.22) 3px 5px 30px 0px`)를 사용합니다. 테두리(border)는 사용하지 않습니다.
    *   **Depth (Glassmorphism):** Sticky Navigation 바 등 떠있는 느낌이 필요한 곳은 반투명 배경(`rgba(250,250,252,0.8)`)과 `backdrop-blur(20px)` 효과를 적용합니다.

## 2. 프로젝트 구조 (Project Structure)
Next.js App Router 기반의 구조를 유지하며, 재사용성을 극대화합니다.

*   `src/app/`: 라우팅 및 전역 레이아웃, 메인 페이지(`page.tsx`), 전역 스타일(`globals.css`)
*   `src/components/ui/`: `Button`, `Card` 등 재사용 가능한 순수 디자인 시스템 컴포넌트
*   `src/components/layout/`: `Navigation`, `Footer` 등 레이아웃 관여 컴포넌트
*   `src/components/sections/`: 포트폴리오의 각 콘텐츠 블록(Hero, About, Projects 등)

## 3. 코드 작성 규칙 (Coding Conventions)
*   **Tailwind CSS (v4):** 스타일링은 모두 Tailwind CSS 유틸리티 클래스를 사용합니다. 커스텀 테마 변수는 `src/app/globals.css` 내 `@theme inline` 블록에 선언되어 있습니다.
*   **TypeScript:** 모든 컴포넌트와 데이터는 TypeScript로 강력하게 타입 지정(Type Safety)되어야 합니다. `any` 타입 사용을 지양합니다.
*   **불필요한 라이브러리 지양:** 기본 React, Next.js, Tailwind CSS 기능만으로도 충분히 구현 가능하도록 작성하며, 불필요한 외부 패키지 추가는 최소화합니다.

## 4. 반응형 레이아웃 기준 (Responsive Design)
*   **Mobile-First Approach:** 모바일 뷰(기본 클래스)를 먼저 작성하고, Tailwind의 반응형 접두사(`sm:`, `md:`, `lg:`)를 활용하여 점진적으로 확장합니다.
*   모바일 환경에서는 섹션 내부 콘텐츠가 주로 단일 컬럼(Stack) 형태로 떨어지도록 구성하며, `md:` (태블릿/데스크탑) 이상부터 다중 컬럼(Grid, Flex 가로 배치)으로 전환합니다.
*   가로 최대 너비는 일반적으로 `max-w-[980px]`를 유지하여 너무 넓은 화면에서 콘텐츠가 분산되지 않도록 중앙 정렬(`mx-auto`)합니다.
