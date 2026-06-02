# Fortune Vibe

AI 오라클이 운세를 알려 주는 React 웹 앱입니다.  
Vite + FSD(Feature-Sliced Design) 구조로 구성되어 있습니다.

## 기능

- 질문 입력 후 Gemini API 기반 운세 생성
- 플라즈마 볼 · 별자리 테마 UI
- 마크다운 형식 운세 결과 (`react-markdown`)
- **운명의 기록 긁어가기** — 결과 클립보드 복사

## 시작하기

```bash
npm install
cp .env.example .env
# .env에 VITE_GEMINI_API_KEY 설정
npm run dev
```

## 환경 변수

| 변수 | 설명 |
|------|------|
| `VITE_GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) API 키 |
| `VITE_GEMINI_MODEL` | (선택) 기본 `gemini-2.5-flash-lite` |

## 스크립트

```bash
npm run dev      # 개발 서버
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 미리보기
```

## 프로젝트 구조 (FSD)

```
src/
├── pages/Home/          # 홈 페이지
├── features/
│   ├── User_Input/      # 질문 입력
│   └── Fortune_Result/  # 운세 결과 · 공유
├── shared/
│   ├── UI/              # Button, Textarea, Loading, PlasmaBall, Markdown
│   ├── API/gemini/      # Gemini 클라이언트
│   └── Lib/             # Hooks, 타입, clipboard
└── App.tsx
```

## License

Private
