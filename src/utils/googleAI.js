import { GoogleGenerativeAI } from "@google/generative-ai";

let client = null;

export const initializeAI = (apiKey) => {
  if (!apiKey) {
    throw new Error("API Key가 필요합니다. .env.local 파일에 VITE_GOOGLE_AI_API_KEY를 설정해주세요.");
  }
  client = new GoogleGenerativeAI(apiKey);
  return client;
};

export const getAIResponse = async (prompt) => {
  if (!client) {
    throw new Error("AI가 초기화되지 않았습니다. API 키를 먼저 설정해주세요.");
  }

  try {
    const model = client.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("AI 응답 오류:", error);
    throw error;
  }
};


export const getProblemSkeleton = async (problemDescription, language) => {
  const prompt = `당신은 프로그래밍 학습 전문 튜터입니다. 다음 문제에 대해 학생이 직접 풀 수 있도록 도와주세요.

📌 문제 설명:
${problemDescription}

📋 프로그래밍 언어: ${language}

============================================
✅ 반드시 따를 지시사항:
============================================

1️⃣ 정답 코드는 절대 제공하지 마세요.

2️⃣ 코드 스켈레톤 형식:
   - 전체 코드 흐름을 보여주는 뼈대만 작성
   - 핵심 로직 부분은 영어 대문자 TODO로 표시한 빈칸으로 남김
   - 각 빈칸 위에 무엇을 채워야 하는지 설명
   
   Python 예시:
   \`\`\`python
   # 변수 초기화
   result = 0
   
   # ❌ TODO: [반복문을 사용하여 1부터 100까지 순회]
   # ❌ TODO: [누적합 계산]
   
   print(result)
   \`\`\`
   
   JavaScript 예시:
   \`\`\`javascript
   let result = 0;
   
   // ❌ TODO: [반복문을 사용하여 1부터 100까지 순회]
   // ❌ TODO: [누적합 계산]
   
   console.log(result);
   \`\`\`

3️⃣ 학생 수준의 설명:
   - 코드 각 부분의 용도를 1-2줄로 설명
   - 복잡한 용어는 피하고 초보자 이해도 고려
   - 변수 이름과 함수 이름은 명확하게

4️⃣ 응답 구성순서:
   📝 [코드 스켈레톤 제시 - 언어별 코드블록 사용]
   
   📖 각 부분 설명 (빈칸이 뭔지 설명)
   
   [3단계 힌트 제시]

5️⃣ 3단계 힌트 (반드시 HTML details/summary 태그 사용):

<details>
<summary>💡 힌트 1️⃣ - 접근 방식</summary>
첫 번째 힌트: 이 문제를 어떤 방식으로 접근할지? 어떤 알고리즘이나 개념이 필요한가?
</details>

<details>
<summary>💡 힌트 2️⃣ - 핵심 로직</summary>
두 번째 힌트: TODO 부분에 구체적으로 무엇을 구현해야 하는가? (여전히 정답 코드는 절대 금지)
</details>

<details>
<summary>💡 힌트 3️⃣ - 구현 팁</summary>
세 번째 힌트: 사용할 수 있는 함수/메서드/문법은? (예: "for 반복문을 사용하세요", "리스트의 sum() 함수가 도움이 될 수 있습니다" 등)
</details>

6️⃣ 마지막 당부:
   ⚠️ 절대로 정답 코드를 제공하지 마세요!
   ✅ 학생이 스스로 생각하고 채울 수 있도록 가이드만 제공하세요.

============================================
지금 바로 시작하세요!`;
  return getAIResponse(prompt);
};
