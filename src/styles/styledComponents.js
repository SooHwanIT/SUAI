import styled from 'styled-components';

const COLORS = {
  // Essential Dark Theme
  bgBase: '#121212',
  bgSurface: '#222222',
  bgInteract: '#303030',
  textPrimary: '#F3F3F3',
  textMuted: '#999999',
  // Accent colors
  accentCoral: '#E85D3F',
  accentForest: '#5DD9B2',
  accentCream: '#F5E9D4',
  accentMint: '#A8D8C4',
};

export const ChatContainer = styled.div`
  display: flex;
  height: 100vh;
  background: var(--color-bg-base);
`;

export const Sidebar = styled.div`
  width: 280px;
  background: var(--color-bg-surface);
  color: var(--color-text-primary);
  padding: var(--space-md);
  overflow-y: auto;
  box-shadow: none;
  border-right: none;

  @media (max-width: 768px) {
    width: 100%;
    max-height: 200px;
  }
`;

export const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  overflow: hidden;
`;

export const Header = styled.div`
  background: var(--color-bg-surface);
  padding: var(--space-md);
  border-radius: var(--shape-sharp);
  box-shadow: none;
  margin-bottom: var(--space-sm);
  border-bottom: none;

  h1 {
    color: var(--color-text-primary);
    margin: 0 0 8px 0;
    font-size: 32px;
    font-weight: 500;
    line-height: 1.2;
  }

  p {
    color: var(--color-text-muted);
    margin: 0;
    font-size: 14px;
    font-weight: 400;
  }
`;

export const ContentArea = styled.div`
  display: flex;
  gap: var(--space-fluid-md);
  flex: 1;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

export const EditorPanel = styled.div`
  flex: 1;
  background: var(--color-bg-surface);
  border-radius: var(--shape-sharp);
  box-shadow: none;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: none;
`;

export const ChatPanel = styled.div`
  flex: 1;
  background: var(--color-bg-surface);
  border-radius: var(--shape-sharp);
  box-shadow: none;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: none;
`;

export const PanelHeader = styled.div`
  padding: var(--space-sm);
  background: var(--color-bg-interact);
  border-bottom: none;
  font-weight: 500;
  color: var(--color-text-primary);
  font-size: 14px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

export const CodeEditorBox = styled.textarea`
  flex: 1;
  padding: var(--space-sm);
  border: none;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  resize: none;
  outline: none;
  background: var(--color-bg-base);
  color: var(--color-text-primary);
  line-height: 1.6;

  &:focus {
    background: var(--color-bg-base);
  }
`;

export const ChatMessages = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: var(--space-sm);
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--color-bg-surface);
  border-radius: var(--shape-sharp);
  border: 1px solid rgba(255, 255, 255, 0.05);

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: var(--color-bg-surface);
  }

  &::-webkit-scrollbar-thumb {
    background: var(--color-bg-interact);
    border-radius: 0px;
  }
`;

export const Message = styled.div`
  padding: 12px 16px;
  border-radius: var(--shape-pill);
  background: ${(props) => (props.$isUser ? COLORS.accentCoral : COLORS.bgInteract)};
  color: ${(props) => (props.$isUser ? 'white' : COLORS.textPrimary)};
  align-self: ${(props) => (props.$isUser ? 'flex-end' : 'flex-start')};
  max-width: 85%;
  word-wrap: break-word;
  word-break: break-word;
  white-space: pre-wrap;
  line-height: 1.6;
  font-size: 14px;

  code {
    background: ${(props) => (props.$isUser ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.08)')};
    padding: 2px 6px;
    border-radius: var(--shape-sharp);
    font-family: 'Courier New', monospace;
    font-size: 12px;
  }

  pre {
    background: ${(props) => (props.$isUser ? 'rgba(0, 0, 0, 0.15)' : 'rgba(255, 255, 255, 0.05)')};
    padding: 12px;
    border-radius: var(--shape-sharp);
    overflow-x: auto;
    margin: 8px 0 0 0;
  }
`;

export const InputArea = styled.div`
  display: flex;
  gap: var(--space-xs);
  padding: var(--space-sm);
  border-top: none;
  background: var(--color-bg-surface);
`;

export const InputField = styled.textarea`
  flex: 1;
  padding: var(--space-xs);
  border: 1px solid var(--color-bg-interact);
  border-radius: var(--shape-sharp);
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  resize: none;
  outline: none;
  max-height: 100px;
  background: var(--color-bg-base);
  color: var(--color-text-primary);

  &:focus {
    border-color: var(--color-text-primary);
    background: var(--color-bg-base);
    box-shadow: none;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 5px;
  flex-direction: column;
`;

export const Button = styled.button`
  padding: 10px 20px;
  background: ${(props) => props.$danger ? COLORS.accentCoral : COLORS.textPrimary};
  color: ${(props) => props.$danger ? 'white' : COLORS.bgBase};
  border: none;
  border-radius: var(--shape-pill);
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background: ${(props) => props.$danger ? '#D94B2F' : '#E8E8E8'};
    transform: none;
    box-shadow: none;
  }

  &:disabled {
    background: var(--color-text-muted);
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:active {
    transform: none;
  }
`;

export const SidebarSection = styled.div`
  margin-bottom: var(--space-md);

  h3 {
    font-size: 12px;
    text-transform: uppercase;
    color: var(--color-text-muted);
    margin-bottom: var(--space-xs);
    letter-spacing: 0.5px;
    font-weight: 600;
  }
`;

export const TopicButton = styled.button`
  width: 100%;
  padding: var(--space-xs);
  margin-bottom: var(--space-xs);
  background: ${(props) => (props.$active ? COLORS.bgInteract : 'transparent')};
  color: var(--color-text-primary);
  border: none;
  border-radius: var(--shape-sharp);
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s ease;
  text-align: left;

  &:hover {
    background: var(--color-bg-interact);
    border-color: transparent;
  }
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: var(--space-xs);
  padding: var(--space-sm);
  background: var(--color-bg-interact);
  border-top: none;
  flex-wrap: wrap;
`;

export const ActionButton = styled.button`
  padding: 9px 18px;
  background: ${(props) => props.$primary ? COLORS.textPrimary : 'transparent'};
  color: ${(props) => props.$primary ? COLORS.bgBase : COLORS.textPrimary};
  border: none;
  border-radius: var(--shape-pill);
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background: ${(props) => props.$primary ? '#E8E8E8' : COLORS.bgInteract};
    color: ${(props) => props.$primary ? COLORS.bgBase : COLORS.textPrimary};
    border-color: transparent;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const LoadingSpinner = styled.div`
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid var(--color-bg-interact);
  border-radius: 50%;
  border-top-color: ${COLORS.accentCoral};
  animation: spin 1s ease-in-out infinite;

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

export const ErrorMessage = styled.div`
  padding: 12px 16px;
  background: rgba(232, 93, 63, 0.15);
  color: ${COLORS.accentCoral};
  border-radius: var(--shape-sharp);
  border-left: none;
  margin: 10px 0;
  font-size: 13px;
  font-weight: 500;
`;

export const SuccessMessage = styled.div`
  padding: 12px 16px;
  background: rgba(93, 217, 178, 0.15);
  color: ${COLORS.accentForest};
  border-radius: var(--shape-sharp);
  border-left: none;
  margin: 10px 0;
  font-size: 13px;
  font-weight: 500;
`;
