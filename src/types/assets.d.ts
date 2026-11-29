
// CSS 모듈
declare module "*.module.css" {
  const styles: { readonly [className: string]: string };
  export default styles;
}

// SVG 파일
declare module "*.svg" {
  const content: string;
  export default content;
}

// SVG를 React 컴포넌트로
declare module "*.svg?react" {
  import { FC, SVGProps } from "react";
  const component: FC<SVGProps<SVGSVGElement>>;
  export default component;
}

// JSON 파일 (--resolveJsonModule으로 해결되지 않는 특수 경우)
declare module "*.json" {
  const value: unknown;
  export default value;
}
