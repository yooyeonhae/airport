# 인천공항 혼잡도 대시보드

인천공항 혼잡도 공공데이터를 보여주고, 로그인한 사용자의 즐겨찾기를 Supabase에 저장하는 대시보드. 상세 요구사항은 [PRD.md](./PRD.md) 참고.

## 기술 스택

- React + TypeScript + Vite
- recharts (차트)
- Supabase (Auth, Database + RLS)
- 공공데이터포털 API (`getPassgrAnncmt`, 프론트엔드에서 직접 `fetch`)

## 환경 변수 (`.env`)

```
VITE_AIRPORT_API_KEY=      # 공공데이터포털 서비스키
VITE_SUPABASE_URL=         # Supabase 프로젝트 URL
VITE_SUPABASE_ANON_KEY=    # Supabase anon key
```

`.env`는 git에 커밋하지 않는다(`.gitignore`에 포함). 값이 필요한 형식은 `.env.example` 참고.

## 실행

```
npm install
npm run dev      # 개발 서버
npm run build    # tsc 타입체크 + 프로덕션 빌드
```

## 폴더 구조

```
src/
  components/     화면 컴포넌트 (헤더, 선택 카드, 상세 카드, 차트, 즐겨찾기, 인증 폼)
  lib/            데이터 접근 계층 (congestionApi, authApi, favoritesApi, supabaseClient, chartTheme)
  mock/           mock 데이터 (혼잡도용, 실제 연동 전 화면 검증용)
  hooks/          useDarkMode
  types.ts        도메인 타입
```

## 구현 현황

### 1. 혼잡도 조회 (F1~F4) — mock 기반

- `src/mock/mockCongestion.ts`: 터미널(T1/T2) × 구역(입국장/출국장) × 오늘/내일 조합으로 **1시간 단위(00:00~23:00, 24개) mock 데이터**를 사인 곡선 패턴으로 생성. 새벽엔 한산, 낮~저녁에 혼잡한 흐름을 흉내냄.
- `src/lib/congestionApi.ts`
  - `fetchCongestionByDate(targetDate)`: 현재는 mock 배열을 반환 (실제 API로 교체 예정 지점, `TODO` 주석 표시).
  - `getCongestionDetail`, `buildTerminalComparisonSeries`, `buildAreaComparisonAtTime`: 조회된 슬롯 배열을 화면에 필요한 형태로 가공하는 순수 함수.
  - `getPassgrAnncmt(selectdate)`: 공공데이터포털 실제 엔드포인트(`https://apis.data.go.kr/B551177/passgrAnncmt/getPassgrAnncmt`)를 `fetch`로 직접 호출하는 함수. **실제 응답으로 CORS·데이터 형태를 검증 완료**(별도 화면 노출은 제거함, 이후 `fetchCongestionByDate`를 mock에서 이 함수로 교체할 때 사용).
- 로그인 여부와 무관하게 조회 기능은 항상 사용 가능 (즐겨찾기만 로그인 필요).

### 2. 화면 구성

- `DateTimeSelector`: 시간/터미널/구역을 각각 카드로 분리, 터미널·구역은 토글 버튼, 시간은 큰 셀렉트. `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))`로 창 크기에 맞춰 반응형 배치.
- `CongestionDetailCard`: 선택한 조건의 예상 승객 수 + 혼잡도 등급 배지. 비로그인 시 "즐겨찾기에 추가" 버튼 대신 로그인 안내 문구 표시.
- `TerminalComparisonChart`: 현재 선택 시간 기준 T1/T2 × 입국장/출국장 막대그래프 (`buildAreaComparisonAtTime` 사용).
- `TerminalTrendChart`: 선택한 구역의 시간대별 T1/T2 추이 꺾은선그래프 (`buildTerminalComparisonSeries` 사용).
- `src/lib/chartTheme.ts`: 다크모드 여부에 따라 그래프 격자·축·툴팁·계열 색상을 일괄 전환.

### 3. 인증 (F5 — 회원가입/로그인/로그아웃)

- `src/lib/supabaseClient.ts`: `.env`의 `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY`로 Supabase 클라이언트 생성.
- `src/lib/authApi.ts`: Supabase Auth 기반 `signUp` / `login` / `logout` / `getCurrentUser`. `signUp`은 이메일 확인 필요 여부(`needsEmailConfirmation`)를 반환해 화면에서 안내 메시지로 분기.
- `Header` + `AuthButton`: 헤더의 "로그인 / 회원가입" 버튼을 누르면 이메일/비밀번호 폼이 열리고, 로그인 상태에서는 이메일 + 로그아웃 버튼을 표시.
- 사용 중인 Supabase 프로젝트: **"yooyeonhae's Project1"** (`sfxmbjcyvkhzbdepzxwv`) — CLAUDE.md의 "airport-dashboard" 지정 프로젝트.

### 4. 즐겨찾기 (F5 — Create/Read/Delete + RLS)

- Supabase `favorites` 테이블 (Supabase MCP로 생성):

  | 컬럼 | 타입 | 설명 |
  |---|---|---|
  | `id` | uuid, PK | `default gen_random_uuid()` |
  | `user_id` | uuid | `auth.users.id` 참조 (FK) |
  | `adate` | date | 즐겨찾기한 날짜 |
  | `atime` | time | 즐겨찾기한 시간 |
  | `created_at` | timestamptz | `default now()` |

- RLS 활성화 + 정책 3개: `SELECT`/`INSERT`/`DELETE` 모두 `auth.uid() = user_id` 조건으로 본인 데이터만 접근 가능.
- `src/lib/favoritesApi.ts`: `getFavorites` / `addFavorite` / `deleteFavorite`가 위 테이블에 직접 CRUD. `targetDate`('today'/'tomorrow')는 저장 시점의 실제 날짜(`adate`)로 변환.
- `FavoritesList`: 비로그인 시 로그인 안내, 로그인 시 본인 즐겨찾기 목록(날짜·시간) + 선택/삭제 버튼.
- 실제 insert/select/delete 및 RLS 격리(다른 사용자 행이 보이지 않는지)를 Supabase MCP로 직접 검증함.

## 알려진 제한 사항 / TODO

- 혼잡도 데이터(F1~F4)는 아직 **mock**. `getPassgrAnncmt`로 실제 연동을 검증해 두었으니, `fetchCongestionByDate`를 이 함수 기반으로 교체하는 작업이 남아있음.
- `favorites` 테이블에는 터미널/구역 컬럼이 없어 즐겨찾기는 "날짜+시간"만 저장됨(터미널·구역은 저장되지 않음). PRD의 원래 설계(터미널+구역+날짜+시간)와 다르게 단순화된 결정이므로, 필요 시 컬럼 추가 논의 필요.
- 즐겨찾기의 "오늘/내일" 판별은 클라이언트의 현재 날짜와 `adate`를 비교하는 방식이라, 저장 시점 이후 날짜가 지나면 오늘/내일 토글에 자동으로 매칭되지 않을 수 있음(PRD 12절 확정 필요 사항 #5와 동일한 이슈).
- 이메일 인증(컨펌 메일) 여부는 현재 Supabase 프로젝트 설정을 그대로 따름(현재는 가입 즉시 로그인되는 상태로 확인됨).
