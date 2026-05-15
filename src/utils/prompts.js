export const PROGRAMMING_TOPICS = {
  python: "Python 기초",
  javascript: "JavaScript 기초",
  html: "HTML 기초",
  css: "CSS 기초",
  react: "React 프레임워크",
  algorithms: "알고리즘",
  datastructures: "자료구조",
  oop: "객체 지향 프로그래밍",
};

export const HELP_TYPES = {
  explain: "개념 설명",
  debug: "버그 수정",
  review: "코드 리뷰",
  practice: "연습 문제",
};

export const getTopicPrompt = (topic) => {
  const prompts = {
    python: "Python 프로그래밍을 배우고 있는 학생입니다. 초보자 수준에서 이해할 수 있도록 설명해주세요.",
    javascript: "JavaScript 프로그래밍을 배우고 있는 학생입니다. 초보자 수준에서 이해할 수 있도록 설명해주세요.",
    react: "React 프레임워크를 배우고 있는 학생입니다. 초보자 수준에서 이해할 수 있도록 설명해주세요.",
    algorithms: "알고리즘과 자료구조를 배우고 있는 학생입니다. 초보자 수준에서 이해할 수 있도록 설명해주세요.",
  };
  return prompts[topic] || "프로그래밍을 배우고 있는 학생입니다.";
};

export const getPracticeProblem = async (topic, difficulty = "easy") => {
  const prompt = `${topic}에 대한 ${difficulty} 난이도의 프로그래밍 연습 문제를 하나 만들어주세요.\n\n형식:\n1. 문제 설명\n2. 입력 예시\n3. 출력 예시\n4. 힌트 (처음 풀 때 도움이 될 만한 팁)`;
  return prompt;
};
