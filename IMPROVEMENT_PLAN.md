# DailyPactice 개선·수정 플랜

> **작성일:** 2026-06-20  
> **최종 갱신:** 2026-06-20  
> **기준 버전:** `index.html` (~3,290줄), `data.js` (~1,204줄), Netlify Functions **4개**  
> **목적:** 프로젝트 분석에서 발견된 불일치·잠재 이슈·개선 여지를 우선순위별로 정리하고, 구체적인 수정 방안을 제시한다.

---

## 진행 현황 (Checkpoint)

| ID | 상태 | 완료일 | 비고 |
|----|------|--------|------|
| P1-01 | ✅ 완료 | 2026-06-20 | `gemini-writing.js` 신규, `getWritingTaskFeedback()` 수정 |
| P1-02 | ✅ 완료 | 2026-06-20 | UI Day 35/40/45 문구를 Day 45 기준으로 통일 |
| P1-03 | ✅ 완료 | 2026-06-20 | 클라이언트 fetch 경로 `/api/*` 통일 확인 |
| P2-01 ~ P4-02 | ⏳ 대기 | — | — |

**상세 체크포인트:** [`SESSION_STATUS.md`](./SESSION_STATUS.md)

---

## 목차

1. [요약 및 우선순위 매트릭스](#1-요약-및-우선순위-매트릭스)
2. [Phase 1 — 즉시 수정 (기능 장애·사용자 혼란)](#2-phase-1--즉시-수정-기능-장애사용자-혼란)
3. [Phase 2 — 단기 개선 (안정성·일관성)](#3-phase-2--단기-개선-안정성일관성)
4. [Phase 3 — 중기 개선 (아키텍처·확장성)](#4-phase-3--중기-개선-아키텍처확장성)
5. [Phase 4 — 장기 개선 (품질·운영)](#5-phase-4--장기-개선-품질운영)
6. [파일별 변경 매트릭스](#6-파일별-변경-매트릭스)
7. [테스트 체크리스트](#7-테스트-체크리스트)
8. [롤백·위험 관리](#8-롤백위험-관리)

---

## 1. 요약 및 우선순위 매트릭스

| ID | 이슈 | 심각도 | 영향 | 예상 공수 | Phase |
|----|------|--------|------|-----------|-------|
| P1-01 | 라이팅 AI 첨삭 API 미동작 | **Critical** | Day 35/40/45 핵심 기능 불가 | 2~4h | 1 |
| P1-02 | UI Day 범위 문구 불일치 (35/40/45) | **완료** | 사용자 혼란 해소 | 0.5h | 1 |
| P1-03 | API 경로 혼용 (`/api/*` vs `/.netlify/functions/*`) | **완료** | 클라이언트 경로 통일 확인 | 0.5h | 1 |
| P2-01 | 학습률 계산에 스피킹·에세이 Task 미반영 | **Medium** | 진도 표시 부정확 | 2h | 2 |
| P2-02 | `progress-api` 프로덕션 한계 미고지 | **Medium** | 백업 기능 오해 | 1h | 2 |
| P2-03 | 로드맵 완료 판정 로직 단순화 (proxy key) | **Low** | Day 20/25/30 등 완료 표시 부정확 | 1.5h | 2 |
| P2-04 | HTML 주석·기본 타이틀 레거시 (Day 35 전용) | **완료** | Day 35/40/45 기준으로 정리 | 0.5h | 2 |
| P2-05 | `GEMINI.md` 모델명·기능 설명 outdated | **Low** | 문서-코드 불일치 | 0.5h | 2 |
| P3-01 | `index.html` 단일 파일 비대화 (~3,300줄) | **Medium** | 유지보수·협업 비용 증가 | 8~16h | 3 |
| P3-02 | `gemini-proxy` 단일 책임 위반 (스피킹 전용) | **Medium** | 기능 확장 시 반복 버그 | 3~4h | 3 |
| P3-03 | 클라우드 동기화 공개 Bin 보안·프라이버시 | **Medium** | 학습 데이터 노출 가능성 | 4~6h | 3 |
| P4-01 | 빌드·린트·테스트 파이프라인 부재 | **Low** | 회귀 버그 위험 | 4~8h | 4 |
| P4-02 | PWA manifest·오프라인 지원 미완성 | **Low** | 모바일 설치 UX 제한 | 3~4h | 4 |

**권장 실행 순서:** P2-01 → P2-02 → (나머지 병렬 가능)

---

## 2. Phase 1 — 즉시 수정 (기능 장애·사용자 혼란)

### P1-01. 라이팅 AI 첨삭 API 미동작

#### 현상

- `getWritingTaskFeedback()` (`index.html` ~2987행)은 `gemini-proxy`에 `{ prompt: "..." }`만 POST한다.
- `gemini-proxy.js`는 `audioBase64` 필수 검증만 수행하며, `prompt` 기반 텍스트 생성 로직이 **없다**.
- 응답 파싱도 스피킹용 JSON 스키마와 라이팅용 Gemini raw response 형식이 **다르다**.

```javascript
// 현재 라이팅 호출 (문제)
fetch('/.netlify/functions/gemini-proxy', {
  method: 'POST',
  body: JSON.stringify({ prompt: prompt })  // ← 프록시가 처리하지 않음
});

// 현재 스피킹 호출 (정상)
fetch('/api/gemini-proxy', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ audioBase64, mimeType, referenceText })
});
```

#### 근본 원인

스피킹 음성 분석용으로 설계된 단일 프록시를 라이팅 텍스트 첨삭에 **재사용**했으나, 서버 측 분기 로직이 구현되지 않았다.

#### 수정 방안 (권장: Option A)

**Option A — 전용 Function 분리 (권장)**

| 항목 | 내용 |
|------|------|
| 신규 파일 | `netlify/functions/gemini-writing.js` |
| 엔드포인트 | `/api/gemini-writing` |
| 입력 | `{ taskPrompt, userText, modelAnswer? }` |
| 출력 | Markdown 텍스트 (또는 구조화 JSON) |
| 모델 | `gemini-2.5-flash` (텍스트 전용, `responseMimeType` 불필요) |

**구현 스케치:**

```javascript
// gemini-writing.js 핵심 로직
const { taskPrompt, userText, modelAnswer } = JSON.parse(event.body);
if (!userText?.trim()) return 400;

const geminiPayload = {
  contents: [{
    parts: [{
      text: `You are an expert TOEFL Writing examiner...
TASK: ${taskPrompt}
STUDENT SUBMISSION: "${userText}"
${modelAnswer ? `MODEL ANSWER (reference): ${modelAnswer}` : ''}
...`
    }]
  }]
};
// fetch → candidates[0].content.parts[0].text 반환
```

**클라이언트 변경 (`index.html`):**

```javascript
// getWritingTaskFeedback() 내부
const currentTask = DB.writing[state.writingDay];
const response = await fetch('/api/gemini-writing', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    taskPrompt: currentTask.prompt,
    userText,
    modelAnswer: currentTask.modelAnswer
  })
});
const feedbackText = await response.text(); // 또는 JSON.parse
```

**Option B — 기존 `gemini-proxy`에 모드 분기 추가**

- `mode: 'speaking' | 'writing'` 필드 추가
- speaking: 기존 audio 로직 유지
- writing: `prompt` + `userText` 처리
- 단점: 단일 파일 책임 과다, 스키마 충돌 위험

#### 완료 기준 (Acceptance Criteria)

- [ ] Day 35/40/45에서 에세이 작성 후 "AI 첨삭" 클릭 시 10초 이내 피드백 표시
- [ ] `GEMINI_API_KEY` 미설정 시 한국어 안내 메시지 표시
- [ ] 빈 입력 시 클라이언트에서 차단 (기존 토스트 유지)
- [x] `netlify dev`에서 `/api/gemini-writing` POST 스모크 테스트 HTTP 200 및 `feedback` JSON 반환
- [ ] Netlify 프로덕션에서 동일 엔드포인트 동작

#### 환경 변수

| 변수 | 용도 | 필수 |
|------|------|------|
| `GEMINI_API_KEY` | Gemini API | 스피킹·라이팅 공통 |

---

### P1-02. UI Day 범위 문구 불일치

#### 현상

| 위치 | 현재 문구 | 실제 데이터 |
|------|-----------|-------------|
| 헤더 서브타이틀 (`index.html` 78행) | Day 1 - **Day 45** | Day 45까지 로드맵·데이터 존재 |
| 대시보드 배너 (`index.html` 132행) | Day 1부터 **Day 45**까지 | Day 45까지 |
| `renderPlannerRoadmap()` | Day 1~**45** | 정확 |
| `updateGlobalProgressBar()` | vocab 18 + reading 9 + writing 66 | Day 41~45 vocab 포함, speaking 미포함 |

**상태:** 완료. 고정 Day 범위 문구와 라이팅 패널 주석·기본 타이틀을 Day 45 기준으로 정리했습니다.

#### 수정 방안

**통일 기준 문구:** `Day 1 - Day 45 빡센 스터디 트레이너`

| 파일 | 위치 | 변경 전 | 변경 후 |
|------|------|---------|---------|
| `index.html` | 78행 `<p>` | Day 1 - Day 40 | Day 1 - Day 45 |
| `index.html` | 132행 배너 | Day 1부터 Day 35까지 ... | Day 1부터 Day 45까지 어휘, 리딩, 스피킹, 라이팅 실수클리닉까지 ... |
| `index.html` | 824행 HTML 주석 | Day 35 전용 | Day 35/40/45 에세이·이메일 라이팅 |
| `index.html` | 827행 `#writing-task-title` 기본값 | Day 35: 실전 ... | Day 35/40/45: 실전 에세이/이메일 라이팅 (동적 렌더 시 덮어씀) |

#### 추가 권장

- 대시보드 배너에 **Day 41~45 확장** 안내 뱃지 추가 (선택): `NEW · Day 41-45 추가`
- `package.json` description을 `Day 1-45`로 갱신

#### 완료 기준

- [x] 앱 내 모든 고정 Day 범위 문구가 45로 통일
- [x] 로드맵·셀렉트 옵션·배너 간 숫자 불일치 없음

---

### P1-03. API 경로 혼용

#### 현상

| 기능 | 현재 경로 |
|------|-----------|
| 스피킹 AI | `/api/gemini-proxy` |
| 라이팅 AI | `/api/gemini-writing` |
| progress-api | `/api/progress-api` |
| cloud-sync | `/api/cloud-sync` |

`netlify.toml`에 `/api/*` → `/.netlify/functions/:splat` 리다이렉트가 있으며, 클라이언트 fetch는 `/api/*` 규칙으로 통일되어 있다.

**상태:** 완료. 클라이언트 fetch 경로에서 `/.netlify/functions/` 직접 참조가 없음을 확인했습니다.

#### 유지 규칙

**규칙:** 클라이언트 fetch는 **항상 `/api/{function-name}`** 사용

| 함수 | 통일 경로 |
|------|-----------|
| gemini-proxy (스피킹) | `/api/gemini-proxy` |
| gemini-writing (신규) | `/api/gemini-writing` |
| progress-api | `/api/progress-api` |
| cloud-sync | `/api/cloud-sync` |

#### 완료 기준

- [x] `index.html` 내 `/.netlify/functions/` 직접 참조 0건
- [x] 로컬 `netlify dev`에서 `/api/gemini-writing` 동작
- [ ] 프로덕션에서 동일 URL로 동작

---

## 3. Phase 2 — 단기 개선 (안정성·일관성)

### P2-01. 학습률 계산에 스피킹·에세이 Task 미반영

#### 현상

`updateGlobalProgressBar()` (1545~1582행):

```javascript
const totalTasks = 18 + 9 + 66;  // vocab(18) + reading(9) + writing sentences only
// speaking 9일, writing-task 3건(35/40/45) 미포함
```

**결과:** 스피킹·에세이를 완료해도 학습률·대시보드 통계에 반영되지 않음.

#### 수정 방안

**Step 1 — `userProgress` 스키마 확장**

```javascript
userProgress: {
  vocabDaysChecked: {},
  quizHighScores: {},
  readingSolved: {},
  writingSentencesSolved: {},
  // 신규
  speakingCompleted: {},    // { "4": true, "9": true, ... }
  writingTasksCompleted: {} // { "35": true, "40": true, "45": true }
}
```

**Step 2 — 완료 시점 기록**

| 이벤트 | 기록 위치 |
|--------|-----------|
| 스피킹 AI 피드백 성공 | `getSpeakingFeedback()` → `speakingCompleted[state.speakingDay] = true` |
| 스피킹 텍스트 시뮬레이션 완료 | `getSimulatedTextFeedback()` 완료 시 (선택) |
| 라이팅 Task AI 첨삭 성공 | `getWritingTaskFeedback()` 성공 시 |
| 라이팅 Task 수동 완료 | 기존 `writing-task-${day}` 키와 통합 |

**Step 3 — 학습률 공식 재정의**

```
totalTasks =
  vocabDays (18) × 2 (체크 + 퀴즈 80점)     = 36 가중치 또는 18일×1
+ readingDays (9)                           = 9
+ writingSentenceItems (66)                 = 66
+ speakingDays (9)                          = 9
+ writingTaskDays (3)                       = 3
────────────────────────────────────────────
합계: 93 (또는 가중치 조정 후 100% 정규화)
```

**권장 공식 (단순 합산):**

```javascript
const VOCAB_DAYS = ["1","3",...,"43"];
const READING_DAYS = ["2","7",...,"42"];
const SPEAKING_DAYS = ["4","9",...,"44"];
const WRITING_TASK_DAYS = ["35","40","45"];

let totalTasks = (VOCAB_DAYS.length * 2) + READING_DAYS.length
               + 66 + SPEAKING_DAYS.length + WRITING_TASK_DAYS.length;
// = 36 + 9 + 66 + 9 + 3 = 123
```

**Step 4 — 대시보드 통계 카드 추가/수정**

| 카드 | 현재 | 변경 |
|------|------|------|
| 보카 | 360개 중 N | 유지 |
| 퀴즈 평균 | 유지 | 유지 |
| 리딩 | 9개 중 N | 유지 |
| 라이팅 | 66문항 중 N | **분리:** 문법 66 + 에세이 3 |
| (신규) 스피킹 | 없음 | 9일 중 N |

**Step 5 — 마이그레이션**

`loadSavedState()` / `loadServerState()` / `cloudSyncLoad()`에서 default 병합:

```javascript
speakingCompleted: {},
writingTasksCompleted: {}
```

기존 `writingSentencesSolved['writing-task-35']` 등은 `writingTasksCompleted['35']`로 **일회성 마이그레이션** 함수 실행.

#### 완료 기준

- [ ] 9개 스피킹 Day 완료 시 학습률 상승
- [ ] Day 35/40/45 에세이 완료 시 학습률·통계 반영
- [ ] 기존 localStorage 데이터 로드 시 크래시 없음

---

### P2-02. `progress-api` 프로덕션 한계 미고지

#### 현상

- `progress-api.js`는 `user_progress.json`에 **로컬 파일 쓰기**
- Netlify 프로덕션에서는 FS 쓰기 실패 → warning 반환하지만 UI에서 **사용자에게 명확히 안내하지 않음**
- 사용자는 "서버 백업이 된다"고 오해할 수 있음

#### 수정 방안

**UI 변경 (`index.html` 데이터 백업 패널):**

```html
<!-- progress-api 관련 안내 배너 추가 -->
<div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
  <i class="fa-solid fa-circle-info mr-1"></i>
  <strong>로컬 서버 백업</strong>은 <code>netlify dev</code> 로컬 개발 환경에서만 파일 저장됩니다.
  배포된 사이트에서는 <strong>클라우드 동기화</strong> 또는 <strong>JSON보내기</strong>를 이용해 주세요.
</div>
```

**코드 변경 (`progress-api.js`):**

- GET 실패/빈 응답 시 `{ fallback: true, message: "..." }` 명시
- POST warning 응답 시 클라이언트 `saveState()`에서 토스트 1회 표시 (프로덕션 hostname 감지)

**문서 변경 (`GEMINI.md`):**

```markdown
## Data Persistence
- localStorage: always (client)
- progress-api: local dev only (user_progress.json)
- cloud-sync: production cross-device (requires JSONBIN_API_KEY)
```

#### 완료 기준

- [ ] 프로덕션 접속 시 백업 한계 안내 문구 표시
- [ ] `netlify dev`에서는 기존 파일 백업 정상 동작

---

### P2-03. 로드맵 완료 판정 로직 단순화 (proxy key)

#### 현상

`renderPlannerRoadmap()` (1900~1909행):

```javascript
// Scramble day: 첫 번째 문항(키 `${subDay}-1`)만 proxy로 완료 판정
checkKey = `${info.subDay}-1`;
```

- Day 20 로드맵 카드: `subDay = "20"` → `20-1`만 확인
- 실제 scramble day 키는 `20`, `25`, `30`, `40_scramble`, `45_scramble`
- Day 40 로드맵: `subDay = "40"` → `writing-task-40` 확인 (정확)
- **Day 20/25/30** 로드맵 완료 아이콘이 **부정확**할 수 있음

#### 수정 방안

**헬퍼 함수 도입:**

```javascript
function isDayModuleComplete(tab, subDay) {
  switch (tab) {
    case 'vocab':
      return !!state.userProgress.vocabDaysChecked[subDay]
          && (state.userProgress.quizHighScores[subDay] || 0) >= 80;
    case 'reading':
      return !!state.userProgress.readingSolved[subDay];
    case 'speaking':
      return !!state.userProgress.speakingCompleted?.[subDay];
    case 'writing':
      if (['35','40','45'].includes(subDay))
        return !!state.userProgress.writingTasksCompleted?.[subDay]
            || !!state.userProgress.writingSentencesSolved[`writing-task-${subDay}`];
      if (['20','25','30'].includes(subDay)) {
        const items = DB.writing[subDay] || [];
        return items.length > 0 && items.every(it =>
          state.userProgress.writingSentencesSolved[`${subDay}-${it.id}`]
        );
      }
      // Clinical mode (5, 10, 15, ...)
      const clinical = DB.writing[subDay];
      if (Array.isArray(clinical))
        return clinical.every(it =>
          state.userProgress.writingSentencesSolved[`${subDay}-${it.id}`]
        );
      return false;
    default:
      return false;
  }
}
```

`renderPlannerRoadmap()`에서 `statusIcon` 결정 시 위 함수 사용.

#### 완료 기준

- [ ] Day 20 scramble 전체 완료 시 로드맵 체크 표시
- [ ] Day 40은 Task 완료 시에만 체크 (scramble은 별도 서브메뉴이므로 로드맵 Day 40 = Task 기준 유지)

---

### P2-04. HTML 주석·기본 타이틀 레거시

#### 변경 목록

| 위치 | 변경 |
|------|------|
| 824행 주석 | `Day 35/40/45 에세이·이메일 라이팅` |
| 1018행 주석 | `라이팅 Task 글자수 트래커` (Day 35 한정 아님) |

---

### P2-05. `GEMINI.md` 문서 갱신

#### 변경 항목

| 섹션 | 현재 | 변경 |
|------|------|------|
| AI Integration | Gemini Pro, gemini-proxy 단일 | Gemini 2.5 Flash, gemini-proxy(스피킹) + gemini-writing(라이팅) |
| Workflow | Day 36+ | Day 46+ (현재 45일 완료 기준) |
| Infrastructure | functions 1개 | functions 4개 목록 |
| Data Persistence | (없음) | P2-02 내용 추가 |

---

## 4. Phase 3 — 중기 개선 (아키텍처·확장성)

### P3-01. `index.html` 모듈 분리

#### 목표 구조

```
DailyPactice/
├── index.html              # HTML shell + 탭 레이아웃만 (~400줄 목표)
├── js/
│   ├── app.js              # window.onload, changeTab, saveState
│   ├── state.js            # state 객체, loadSavedState, merge helpers
│   ├── dashboard.js        # renderPlannerRoadmap, updateGlobalProgressBar
│   ├── vocab.js            # loadVocabDay, renderVocabTable, quiz
│   ├── reading.js          # loadReadingDay, gradeReading
│   ├── speaking.js         # recording, getSpeakingFeedback
│   ├── writing.js          # clinical, scramble, task, AI feedback
│   ├── wrong-notes.js      # renderWrongNotes, recordWrongItem
│   ├── cloud-sync.js       # JSONBin 연동
│   └── utils.js            # showToast, escapeHtml, blobToBase64
├── data.js                 # 유지 (또는 data/ 폴더 분할)
└── css/
    └── custom.css          # Tailwind 외 커스텀 스타일
```

#### 마이그레이션 전략 (점진적)

1. **1단계:** `<script src="js/utils.js">` 등 순수 함수만 분리 (동작 변화 없음)
2. **2단계:** 탭별 IIFE 또는 ES module (`type="module"`)로 분리
3. **3단계:** `state`를 단일 export로 관리
4. **주의:** Netlify는 정적 파일 서빙이므로 **빌드 없이** `<script>` 순서만 관리 가능. ES modules 권장.

#### 완료 기준

- [ ] `index.html` 1,000줄 이하
- [ ] 기능 회귀 없음 (수동 테스트 체크리스트 통과)

---

### P3-02. Gemini Function 책임 분리 정리

#### 목표 아키텍처

```
/api/gemini-proxy    → 스피킹 (audio + referenceText) → JSON schema
/api/gemini-writing  → 라이팅 (taskPrompt + userText) → Markdown text
```

**공통 모듈 추출 (선택):**

```
netlify/functions/_shared/gemini-client.js
  - getApiKey()
  - callGemini(model, payload)
  - corsHeaders()
```

#### 완료 기준

- [ ] 각 Function 단일 책임
- [ ] 에러 메시지 한국어 통일

---

### P3-03. 클라우드 동기화 보안·프라이버시

#### 현상

`cloud-sync.js`:

```javascript
'X-Bin-Private': 'false'  // 공개 저장
```

Bin ID만 알면 누구나 학습 진도·오답노트·에세이 초안 조회 가능.

#### 수정 방안 (단계별)

**단기 (최소 조치):**

- UI에 "클라우드 데이터는 Bin ID로 복원 가능합니다. ID를 타인과 공유하지 마세요" 경고
- Bin ID 표시 시 마스킹 (`abc1...xyz9`) + 복사 버튼

**중기 (권장):**

- `X-Bin-Private: true` + JSONBin Access Key를 사용자별로 생성·저장 (localStorage)
- 또는 Netlify Blobs / Supabase / Firebase 등 인증 기반 스토리지로 마이그레이션

**장기:**

- 간단한 PIN 또는 이메일 매직링크 기반 사용자 인증

#### 완료 기준

- [ ] 공개 Bin 기본값 제거 또는 사용자 명시 동의
- [ ] 프라이버시 안내 문구 표시

---

## 5. Phase 4 — 장기 개선 (품질·운영)

### P4-01. 빌드·린트·테스트 파이프라인

#### 제안 스택 (최소 구성)

```json
// package.json scripts 추가안
{
  "scripts": {
    "dev": "netlify dev",
    "lint:html": "html-validate index.html",
    "lint:js": "eslint js/ netlify/functions/",
    "test:unit": "node --test tests/",
    "test:e2e": "playwright test"
  },
  "devDependencies": {
    "eslint": "^9",
    "html-validate": "^9",
    "@playwright/test": "^1"
  }
}
```

#### 우선 테스트 대상

| 영역 | 테스트 유형 |
|------|-------------|
| `isDayModuleComplete()` | Unit |
| `loadSavedState()` 마이그레이션 | Unit |
| 학습률 계산 | Unit |
| gemini-writing Function | Integration (mock fetch) |
| 탭 전환·Day 로드 | E2E (Playwright) |

---

### P4-02. PWA manifest·오프라인 지원

#### 현상

- `apple-mobile-web-app-*` 메타만 존재
- `manifest.json`, Service Worker 없음
- `data.js` + `index.html` 오프라인 캐시 미구현

#### 제안

```
manifest.json       # name, icons, theme_color: #d92323
sw.js               # cache-first for static assets
```

오프라인 시 AI 기능은 불가 → "오프라인 모드: AI 첨삭 비활성" 배너 표시.

---

## 6. 파일별 변경 매트릭스

| 파일 | Phase | 변경 유형 | 주요 작업 |
|------|-------|-----------|-----------|
| `index.html` | 1, 2 | 수정 | UI 문구, API URL, 학습률, 백업 안내, roadmap helper |
| `netlify/functions/gemini-writing.js` | 1 | **신규** | 라이팅 AI 프록시 |
| `netlify/functions/gemini-proxy.js` | 1~3 | 수정(선택) | 스피킹 전용 유지 또는 공통 모듈화 |
| `netlify/functions/progress-api.js` | 2 | 수정 | fallback 응답 명시 |
| `netlify/functions/cloud-sync.js` | 3 | 수정 | private bin, 에러 메시지 |
| `netlify.toml` | 1 | 확인 | redirect 규칙 유지 (변경 불필요) |
| `GEMINI.md` | 2 | 수정 | 문서 동기화 |
| `package.json` | 4 | 수정 | dev 스크립트, lint |
| `js/*.js` | 3 | **신규** | 모듈 분리 |
| `IMPROVEMENT_PLAN.md` | - | 유지 | 본 문서 |

---

## 7. 테스트 체크리스트

### Phase 1 완료 후

- [ ] Day 35 라이팅: 에세이 입력 → AI 첨삭 → Markdown 피드백 표시
- [ ] Day 40, 45 라이팅 Task 동일 확인
- [ ] Day 4 스피킹: 녹음 → AI 발음 점수 (기존 기능 회귀 없음)
- [ ] 헤더·배너 Day 45 문구 확인
- [ ] 모든 fetch가 `/api/*` 경로 사용

### Phase 2 완료 후

- [ ] 스피킹 완료 후 학습률 % 변화
- [ ] 에세이 Task 완료 후 통계 카드 갱신
- [ ] 기존 `user_progress.json` / localStorage 로드 시 에러 없음
- [ ] Day 20 scramble 전체 완료 → 로드맵 체크 아이콘
- [ ] 프로덕션 URL에서 백업 한계 안내 표시

### Phase 3 완료 후

- [ ] 모듈 분리 후 6개 탭 전체 수동 탐색
- [ ] 클라우드 동기화 활성화·복원 E2E
- [ ] `netlify dev` + 프로덕션 배포 smoke test

---

## 8. 롤백·위험 관리

| 작업 | 위험 | 완화 |
|------|------|------|
| P1-01 gemini-writing 신규 | API 키 노출, 비용 | 서버사이드만 키 사용 (현행 유지) |
| P2-01 userProgress 스키마 확장 | 기존 사용자 데이터 깨짐 | default merge + 마이그레이션 함수 |
| P3-01 모듈 분리 | 전역 변수·스크립트 순서 버그 | 단계적 분리, 탭별 회귀 테스트 |
| P3-03 private Bin | 기존 공개 Bin 복원 불가 | 마이그레이션 가이드 + 수동 JSON 백업 안내 |

**롤백 원칙:**

- Phase별 별도 git branch (`fix/phase-1-writing-ai`, `fix/phase-2-progress`)
- Function 신규 추가는 기존 `gemini-proxy` **비파괴** 방식 우선

---

## 부록 A. Day 41~45 콘텐츠 현황 (참고)

| 모듈 | Day | data.js 키 존재 | UI 셀렉트 존재 |
|------|-----|-----------------|----------------|
| Vocab | 41, 43 | ✅ | ✅ (vocab day select) |
| Reading | 42 | ✅ | ✅ |
| Speaking | 44 | ✅ | ✅ |
| Writing Task | 45 | ✅ | ✅ |
| Writing Scramble | 45_scramble | ✅ | ✅ |

**결론:** Day 41~45 데이터·UI, 고정 문구, 로컬 라이팅 AI 엔드포인트는 구현·검증 완료. 남은 확인 항목은 **프로덕션 배포 환경 스모크 테스트**이다.

---

## 부록 B. 권장 작업 일정 (예시)

| 주차 | 작업 | 산출물 |
|------|------|--------|
| 1일차 | P1-01, P1-02, P1-03 | gemini-writing.js, UI 문구, API 통일 |
| 2일차 | P2-01, P2-02 | 학습률 재설계, 백업 안내 |
| 3일차 | P2-03 ~ P2-05 | 로드맵 helper, 문서 갱신 |
| 2주차 | P3-01 (1~2단계) | utils/state 분리 |
| 3주차 | P3-02, P3-03 | Function 정리, 클라우드 보안 |
| 4주차+ | P4-01, P4-02 | CI, PWA (선택) |

---

## 부록 C. 관련 코드 위치 빠른 참조

| 기능 | 파일 | 대략적 행号 |
|------|------|-------------|
| 헤더 Day 문구 | `index.html` | 78 |
| 배너 Day 문구 | `index.html` | 132 |
| 학습률 계산 | `index.html` | 1545–1582 |
| 로드맵 렌더 | `index.html` | 1815–1910 |
| 스피킹 AI | `index.html` | 2639–2703 |
| 라이팅 AI | `index.html` | 2987–3041 |
| Gemini 스피킹 프록시 | `gemini-proxy.js` | 전체 |
| 클라우드 동기화 | `index.html` | 1296–1470 |
| progress-api | `progress-api.js` | 전체 |

---

*본 문서는 코드 분석 기준 초안이며, 구현 시 실제 diff와 함께 `GEMINI.md` 및 `Multi-Agent Handover.md` 세션 상태를 갱신할 것.*
