
// window 객체에 커스텀 속성 추가
interface Window {
  analytics: {
    track(event: string, properties?: Record<string, unknown>): void;
    identify(userId: string): void;
  };
  __APP_CONFIG__: {
    apiUrl: string;
    featureFlags: Record<string, boolean>;
  };
}
