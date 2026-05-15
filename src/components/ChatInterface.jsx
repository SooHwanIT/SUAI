import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import {
  ChatMessages,
  Message,
  InputArea,
  InputField,
  ButtonGroup,
  Button,
  LoadingSpinner,
} from '../styles/styledComponents';

export default function ChatInterface({ onSendMessage, messages, isLoading, onExplain, onDebug, onReview, onSkeleton, code }) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };


  return (
    <>
      <ChatMessages>
        {messages.length === 0 ? (
          <Message $isUser={false} style={{ alignSelf: 'center', opacity: 0.5 }}>
            AI 어시스턴트가 준비되었습니다. 질문을 해보세요! 💡
          </Message>
        ) : (
          messages.map((msg, idx) => (
            <Message key={idx} $isUser={msg.isUser}>
              {msg.isUser ? (
                msg.content
              ) : (
                <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                  {msg.content}
                </ReactMarkdown>
              )}
            </Message>
          ))
        )}
        {isLoading && (
          <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <LoadingSpinner />
            <span>생각 중...</span>
          </div>
        )}
      </ChatMessages>


      <InputArea>
        <InputField
          placeholder="📝 문제 설명을 입력하면 기본적으로 뼈대 & 힌트를 요청합니다. (예: 1부터 100까지의 합 구하기)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          disabled={isLoading}
          rows="3"
        />
        <ButtonGroup>
          <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
            {isLoading ? <LoadingSpinner /> : '📝 뼈대 & 힌트 요청'}
          </Button>
        </ButtonGroup>
      </InputArea>
    </>
  );
}
