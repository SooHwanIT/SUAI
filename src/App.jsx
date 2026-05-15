import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import CodeEditor from './components/CodeEditor';
import ChatInterface from './components/ChatInterface';
import {
  ChatContainer,
  MainContent,
  Header,
  ContentArea,
  EditorPanel,
  ChatPanel,
  PanelHeader,
  ErrorMessage,
  SuccessMessage,
} from './styles/styledComponents';
import {
  initializeAI,
  getProblemSkeleton
} from './utils/googleAI';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [aiInitialized, setAiInitialized] = useState(false);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('python');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('python');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInitialize = (key) => {
    try {
      initializeAI(key);
      setAiInitialized(true);
      setApiKey(key);
      setSuccess('✅ API 연결 성공!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('❌ API 연결 실패: ' + err.message);
      setTimeout(() => setError(''), 3000);
    }
  };

  // 환경변수에서 API 키 로드
  useEffect(() => {
    const envKey = import.meta.env.VITE_GOOGLE_AI_API_KEY;
    if (envKey) {
      setTimeout(() => handleInitialize(envKey), 0);
    }
  }, []);

  const extractFirstCodeBlock = (text) => {
    const fencedMatch = text.match(/```(?:[a-zA-Z0-9+-]*)?\n([\s\S]*?)```/);
    if (fencedMatch) {
      return fencedMatch[1].trimEnd();
    }

    const sectionMatch = text.match(/📝\s*코드\s*스켈레톤\s*([\s\S]*?)(?:\n📖|\n\[3단계 힌트 제시\]|$)/i);
    if (sectionMatch) {
      return sectionMatch[1].trim();
    }

    return null;
  };

  const handleSkeleton = async (problemDescription) => {
    if (!problemDescription.trim()) {
      setError('❌ 문제 설명을 입력해주세요.');
      return;
    }

    const userMessage = `문제(${language}): ${problemDescription}\n(구조 및 힌트 요청)`;
    setMessages([...messages, { content: userMessage, isUser: true }]);
    setIsLoading(true);
    setError('');

    try {
      const response = await getProblemSkeleton(problemDescription, language);
      setMessages((prev) => [...prev, { content: response, isUser: false }] );

      const codeBlock = extractFirstCodeBlock(response);
      if (codeBlock) {
        setCode(codeBlock);
      }
    } catch (err) {
      setError('❌ 문제 구조 생성 중 오류: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ChatContainer>
      <Sidebar
        selectedTopic={selectedTopic}
        setSelectedTopic={setSelectedTopic}
        apiKey={apiKey}
        setApiKey={setApiKey}
        onInitialize={handleInitialize}
      />
      <MainContent>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        {success && <SuccessMessage>{success}</SuccessMessage>}
        <Header>
          <h1>💻 SUAI - 프로그래밍 학습 어시스턴트</h1>
          <p>
            {aiInitialized ? (
              <>✅ AI 준비 완료 - 코드를 작성하고 도움을 받으세요!</>
            ) : (
              <>⚠️ 좌측에서 API 키를 입력하고 연결해주세요.</>
            )}
          </p>
        </Header>
        <ContentArea>
          <EditorPanel>
            <CodeEditor
              code={code}
              setCode={setCode}
              language={language}
              setLanguage={setLanguage}
            />
          </EditorPanel>
          <ChatPanel>
            <PanelHeader>💬 AI 챗</PanelHeader>
            <ChatInterface
              onSendMessage={handleSkeleton}
              messages={messages}
              isLoading={isLoading}
              onSkeleton={handleSkeleton}
              code={code}
            />
          </ChatPanel>
        </ContentArea>
      </MainContent>
    </ChatContainer>
  );
}

export default App;

