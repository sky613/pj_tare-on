# 개발 기록

## 2026-12-10 · Phase 1 Core Foundation

- 저장소와 개발 환경을 확인했다. Node.js 24.16.0, npm 11.13.0, Python 3.14.6, Docker CLI 29.5.3, Docker Compose 5.1.4가 있다. 현재 권한으로 Docker 엔진에 연결할 수 없었으며, 환경변수·PATH·Windows 기본 경로에서 Android SDK와 에뮬레이터를 찾지 못했다. PATH에 Java가 없다.
- Expo Development Build용 앱 진입점, 한국어 소개 화면과 디자인 토큰, FastAPI 상태 응답, PostgreSQL Compose 설정, 오행별 펫 기본 데이터, 정적 검사 CI를 추가했다.
- ESLint, TypeScript, Python Ruff, Docker Compose 설정 파싱을 확인했다. 첫 ESLint 실행은 Windows 상위 폴더 읽기 권한에 막혔으며, 경로 접근이 가능한 환경에서 다시 실행해 통과했다.
- 사용자 요청에 따라 테스트 코드와 CI 테스트 단계는 작성하지 않았으며 테스트를 실행하지 않았다. Android 빌드 및 Docker 컨테이너 시작은 확인하지 못했다.
- 남은 Phase 1 작업은 사주 계산 규칙과 엔진, DB 마이그레이션, 인증·동의·연령 처리, 펫 생성과 모바일 온보딩이다. Supabase 자격 증명은 인증 작업에서 필요하며 이번 개발 기반에는 Mock 인증을 포함하지 않았다.
