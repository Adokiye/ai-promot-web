import { useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Header } from './components/Header';
import { ChatArea } from './components/ChatArea';
import { ChatInput } from './components/ChatInput';
import { useChat } from './hooks/useChat';

function App() {
  const {
    messages,
    isLoading,
    error,
    failedPrompt,
    consumeFailedPrompt,
    provider,
    setProvider,
    send,
    clear,
    dismissError,
  } = useChat();

  useEffect(() => {
    if (error) {
      toast.error(error, {
        duration: 5000,
        style: {
          background: '#FFF',
          color: '#333333',
          border: '1px solid #F3564D',
          borderRadius: '12px',
          fontSize: '14px',
          fontFamily: "'Montserrat', sans-serif",
          maxWidth: '48rem',
          wordBreak: 'break-word' as const,
          overflow: 'hidden',
        },
        iconTheme: {
          primary: '#F3564D',
          secondary: '#FFF',
        },
      });
      dismissError();
    }
  }, [error, dismissError]);

  return (
    <div className="h-screen flex flex-col">
      <Header
        onClear={clear}
        hasMessages={messages.length > 0}
        provider={provider}
        onProviderChange={setProvider}
      />

      {/* Spacer for fixed header */}
      <div className="h-16 shrink-0" />

      <ChatArea messages={messages} isLoading={isLoading} />
      <ChatInput
        onSend={send}
        isLoading={isLoading}
        failedPrompt={failedPrompt}
        onFailedPromptConsumed={consumeFailedPrompt}
      />

      <Toaster position="top-center" />
    </div>
  );
}

export default App;
