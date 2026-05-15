import { PanelHeader, CodeEditorBox } from '../styles/styledComponents';

export default function CodeEditor({ code, setCode, language, setLanguage }) {
  const languages = ['python', 'javascript', 'html', 'css', 'java', 'cpp'];

  return (
    <>
      <PanelHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>코드 에디터</span>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            padding: '5px',
            borderRadius: '3px',
            border: '1px solid #ddd',
            fontSize: '12px',
          }}
        >
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang.toUpperCase()}
            </option>
          ))}
        </select>
      </PanelHeader>
      <CodeEditorBox
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="💡 팁: 뼈대 코드가 필요한 경우 여기는 비워두고 우측의 '📝 뼈대 & 힌트 요청'을 사용하세요. 코드 설명/리뷰가 필요한 경우 코드를 여기에 붙여넣으세요."
      />
    </>
  );
}
