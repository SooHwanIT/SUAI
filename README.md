# 📚 SUAI - 프로그래밍 학습 AI 어시스턴트

Google AI Studio의 Gemini 모델을 활용한 프로그래밍 학습 도구입니다. 학생들이 코드를 작성하고 실시간으로 도움을 받을 수 있습니다.

## 🚀 주요 기능

- **💡 코드 설명**: 복잡한 코드를 초보자 수준에서 이해할 수 있도록 설명
- **🐛 버그 찾기**: 코드의 에러와 문제점을 분석하고 해결 방법 제시
- **👀 코드 리뷰**: 코드의 좋은 점, 개선점, 베스트 프랙티스 피드백
- **💬 AI 챗**: 일반적인 프로그래밍 질문에 대한 답변
- **🎨 다양한 언어 지원**: Python, JavaScript, HTML, CSS, Java, C++ 등

## 📋 기술 스택

- **Frontend**: React + Vite
- **Styling**: Styled Components
- **AI**: Google Generative AI (Gemini Pro)
- **State Management**: React Hooks

## 🛠️ 설치 및 실행

### 1. 프로젝트 클론 및 의존성 설치

\`\`\`bash
cd SUAI
npm install
\`\`\`

### 2. Google AI Studio API 키 발급

1. [Google AI Studio](https://aistudio.google.com) 방문
2. "Get API Key" 클릭
3. "Create API Key in new project" 선택
4. API 키 복사

### 3. 환경 변수 설정

\`\`.env.local\` 파일을 생성하고 다음 내용 추가:

\`\`\`env
VITE_GOOGLE_AI_API_KEY=your_api_key_here
\`\`\`

또는 애플리케이션 실행 후 왼쪽 사이드바에서 직접 API 키 입력 가능합니다.

### 4. 개발 서버 실행

\`\`\`bash
npm run dev
\`\`\`

브라우저에서 \`http://localhost:5173\` 열기

## 📖 사용 방법

1. **API 키 입력**: 왼쪽 사이드바의 "API 설정" 섹션에 Google AI API 키 입력
2. **API 연결 클릭**: "🔑 API 연결" 버튼 클릭하여 AI 활성화
3. **코드 작성**: 왼쪽 "코드 에디터"에 분석할 코드 붙여넣기
4. **프로그래밍 언어 선택**: 코드 에디터 상단의 언어 선택 드롭다운에서 언어 선택
5. **AI 요청하기**:
   - **💡 설명 요청**: 코드의 기능을 자세히 설명받기
   - **🐛 버그 찾기**: 코드의 문제점과 해결 방법 알기
   - **👀 코드 리뷰**: 코드 개선 사항과 베스트 프랙티스 받기
6. **질문하기**: 오른쪽 채팅창에 일반적인 프로그래밍 질문 입력

## 🎓 학습 주제

- Python 기초
- JavaScript 기초
- HTML 기초
- CSS 기초
- React 프레임워크
- 알고리즘
- 자료구조
- 객체 지향 프로그래밍

## 📁 프로젝트 구조

\`\`\`
SUAI/
├── src/
│   ├── components/
│   │   ├── ChatInterface.jsx      # 채팅 인터페이스
│   │   ├── CodeEditor.jsx         # 코드 에디터
│   │   └── Sidebar.jsx            # 사이드바 (주제/API 설정)
│   ├── styles/
│   │   ├── globalStyles.js        # 전역 스타일
│   │   └── styledComponents.js    # 스타일 컴포넌트
│   ├── utils/
│   │   ├── googleAI.js            # Google AI API 함수
│   │   └── prompts.js             # 프롬프트 템플릿
│   ├── App.jsx                    # 메인 앱 컴포넌트
│   └── main.jsx                   # 진입점
├── .env.example                   # 환경변수 예제
├── .env.local                     # 실제 환경변수 (git 제외)
├── index.html                     # HTML 진입점
├── vite.config.js                 # Vite 설정
├── package.json                   # 의존성 관리
└── README.md                      # 이 파일
\`\`\`

## ⚙️ 환경 변수

- \`VITE_GOOGLE_AI_API_KEY\`: Google Generative AI API 키

## 🔐 보안 주의사항

- ⚠️ API 키를 절대 GitHub에 업로드하지 마세요
- ⚠️ \`.env.local\` 파일은 \`.gitignore\`에 포함되어 있습니다
- ⚠️ 공개 저장소에 업로드 전 API 키 무효화하세요

## 🐛 문제 해결

### API 연결 오류
- API 키가 정확한지 확인
- [Google AI Studio](https://aistudio.google.com)에서 활성 API 키 확인
- 브라우저 개발자 도구 콘솔에서 에러 메시지 확인

### 응답이 없는 경우
- 인터넷 연결 확인
- API 할당량(quota) 확인
- 브라우저 개발자 도구의 Network 탭에서 요청 상태 확인

## 📝 라이센스

MIT License

## 🤝 기여하기

버그 리포트, 기능 제안, Pull Request를 환영합니다!

## 👨‍💻 개발자

[학생명]

## 📚 참고 자료

- [Google AI Studio 문서](https://ai.google.dev)
- [Vite 문서](https://vitejs.dev)
- [React 문서](https://react.dev)
- [Styled Components 문서](https://styled-components.com)

---

**SUAI**로 즐거운 프로그래밍 학습 되세요! 🚀
