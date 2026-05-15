import { Sidebar, SidebarSection, TopicButton } from '../styles/styledComponents';
import { PROGRAMMING_TOPICS } from '../utils/prompts';

export default function SidebarComponent({ selectedTopic, setSelectedTopic, apiKey, setApiKey, onInitialize }) {
  const handleApiKeySubmit = () => {
    if (apiKey.trim()) {
      onInitialize(apiKey);
    }
  };

  return (
    <Sidebar>
      <h2 style={{ marginBottom: '20px', fontSize: '18px' }}>📚 SUAI</h2>

      <SidebarSection>
        <h3>API 설정</h3>
        <input
          type="password"
          placeholder="Google AI API 키"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            marginBottom: '10px',
            background: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            fontSize: '12px',
          }}
        />
        <input
          type="text"
          placeholder="API 키 이름 (선택)"
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            marginBottom: '10px',
            background: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            fontSize: '12px',
          }}
        />
        <button
          onClick={handleApiKeySubmit}
          style={{
            width: '100%',
            padding: '10px',
            background: 'rgba(255, 255, 255, 0.3)',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.3)';
          }}
        >
          🔑 API 연결
        </button>
        <p style={{ fontSize: '11px', marginTop: '10px', opacity: 0.7 }}>
          🔗 <a href="https://aistudio.google.com" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>
            AI Studio에서 API 키 발급받기
          </a>
        </p>
      </SidebarSection>

      <SidebarSection>
        <h3>학습 주제</h3>
        {Object.entries(PROGRAMMING_TOPICS).map(([key, label]) => (
          <TopicButton
            key={key}
            $active={selectedTopic === key}
            onClick={() => setSelectedTopic(key)}
          >
            {label}
          </TopicButton>
        ))}
      </SidebarSection>

      <SidebarSection style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.2)' }}>
        <h3 style={{ fontSize: '13px', marginBottom: '10px' }}>🎯 사용 가이드</h3>
        <p style={{ fontSize: '11px', opacity: 0.8, lineHeight: '1.6' }}>
          <strong>뼈대 & 힌트 요청 (추천 기능):</strong>
        </p>
        <p style={{ fontSize: '10px', opacity: 0.7, lineHeight: '1.6', marginBottom: '10px' }}>
          1️⃣ 왼쪽에서 <strong>언어 선택</strong><br/>
          2️⃣ 문제 설명 입력 (예: "1부터 N까지 합 구하기")<br/>
          3️⃣ <strong>"📝 뼈대 & 힌트 요청"</strong> 클릭<br/>
          ✨ 코드 뼈대 + 3단계 힌트 받기!
        </p>
        <hr style={{ border: 'none', borderTop: '1px solid rgba(255, 255, 255, 0.1)', margin: '10px 0' }} />
        <p style={{ fontSize: '10px', opacity: 0.6 }}>
          💡 다른 기능: 코드를 에디터에 붙여넣고 설명, 버그 찾기, 코드 리뷰 버튼을 사용하세요!
        </p>
      </SidebarSection>
    </Sidebar>
  );
}
