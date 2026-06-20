# DailyPactice — 세션 체크포인트 (2026-06-20)

> **상태:** Phase 2 완료, Phase 3 진행 중 (중단)
> **목적:** 현재 구현 완료된 기능과 리팩터링 진행 상황을 기록.

---

## 완료된 작업

### 1. Phase 2: 학습 데이터 및 로드맵 개선
- **P2-01 (학습률 계산)**: 스피킹/에세이 태스크 완료 여부 반영, `userProgress` 스키마 확장, UI 카드 갱신.
- **P2-02 (백업 안내)**: 로컬 서버 백업 한계 안내 배너 추가.
- **P2-03 (로드맵 로직)**: `isDayModuleComplete` 헬퍼 함수 도입 및 정확한 완료 배지 표시.
- **P2-05 (문서 동기화)**: `GEMINI.md` 내용 최신화.

### 2. Phase 3: 아키텍처 모듈화 (진행 중)
- **JS 폴더 구조 생성**: `/js` 디렉토리 생성 완료.
- **유틸리티 분리**: `escapeHtml`, `showToast`, `blobToBase64` 함수를 `js/utils.js`로 추출 완료.
- **상태 관리 분리**: `state` 객체 및 상태 관리 함수(`loadSavedState`, `saveStateToLocal` 등)를 `js/state.js`로 추출 완료.

---

## 현재 구조

```
DailyPactice/
├── index.html              # Shell (기능 분리 시작됨)
├── js/
│   ├── utils.js            # 유틸리티 함수 (추출 완료)
│   └── state.js            # 상태 관리 (추출 완료)
├── data.js                 # 데이터 레이어
└── ...
```

---

## 향후 계획 (Phase 3 잔여)

1. **기능별 모듈 분리**:
   - `js/dashboard.js`: `renderPlannerRoadmap`, `updateGlobalProgressBar` 등
   - `js/vocab.js`: 보카 로직
   - `js/reading.js`: 리딩 로직
   - `js/speaking.js`: 스피킹 로직
   - `js/writing.js`: 라이팅 로직
2. **Gemini Functions 책임 분리 정리**: `gemini-proxy`와 `gemini-writing` 역할 재정립.
3. **보안/운영 개선**: P3-03 (클라우드 동기화 보안), P4 (빌드/린트).
