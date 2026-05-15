# SUAI 설정 가이드

## 빠른 시작

### 1단계: API 키 발급

https://aistudio.google.com 방문 후:
1. "Get API Key" 클릭
2. "Create API Key in new project" 선택
3. API 키 복사

### 2단계: 환경 변수 설정

`.env.local` 파일을 프로젝트 루트에 생성:

```env
VITE_GOOGLE_AI_API_KEY=your_api_key_here
```

### 3단계: 앱 실행

```bash
npm install
npm run dev
```

### 4단계: 브라우저에서 앱 접속

http://localhost:5173

### 5단계: (선택) 앱 내에서 API 키 입력

런타임에 환경변수를 설정하지 않았다면, 앱 왼쪽 사이드바의 API 설정 섹션에서 직접 입력 가능합니다.

## 주의사항

⚠️ **보안**: `.env.local` 파일은 절대 GitHub에 업로드하지 마세요!
