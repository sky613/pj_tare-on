# 기술 결정

## 2026-12-10 · Phase 1 개발 기반

- Expo SDK 55, React Native 0.83, React 19.2 조합은 Expo 공식 템플릿을 기준으로 선택했다. SDK 55 기본 설정의 Android 컴파일·대상 API 수준은 36이다. [SDK 호환 표](https://docs.expo.dev/versions/v55.0.0/#support-for-android-and-ios-versions) · [공식 템플릿](https://github.com/expo/expo/blob/sdk-55/templates/expo-template-default/package.json) · [Google Play 대상 API 정책](https://developer.android.com/google/play/requirements/target-sdk)
- Expo 공식 템플릿과 같은 React·React DOM 19.2.0을 사용한다. npm workspaces의 peer dependency 해석으로 React 사본이 두 개 생기는 것을 막기 위해 루트에서 같은 버전을 강제하고 lockfile을 보관한다.
- Expo Router와 `expo-dev-client`로 Android Development Build 진입점을 구성했다. `app.tareon.mobile`은 로컬 개발 식별자이며 스토어 등록 전에 확정한다. [Expo Router](https://docs.expo.dev/versions/v55.0.0/sdk/router/) · [Development Build](https://docs.expo.dev/develop/development-builds/use-development-builds/)
- Node.js 24의 npm workspaces로 모바일과 콘텐츠 패키지를 관리한다. SecureStore, Reanimated, Notifications의 호환 버전은 SDK 55의 목록을 기준으로 사용 기능을 구현할 때 설치한다. 상태 관리, 캐시, i18next도 사용 기능과 함께 연결한다. [Expo 모노레포 가이드](https://docs.expo.dev/guides/monorepos/) · [SDK 55 패키지 버전](https://github.com/expo/expo/blob/sdk-55/packages/expo/bundledNativeModules.json)
- Python 3.14의 FastAPI·Pydantic·Uvicorn으로 API를 시작한다. 로컬 PostgreSQL 17은 Compose로 관리하며, SQLAlchemy와 Alembic은 첫 DB 스키마 작업에서 도입한다. [FastAPI 설치 가이드](https://fastapi.tiangolo.com/tutorial/) · [Compose 환경변수 문서](https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/)
- 사용자 요청에 따라 CI는 모바일 ESLint·TypeScript와 API Ruff 정적 검사만 구성한다.
