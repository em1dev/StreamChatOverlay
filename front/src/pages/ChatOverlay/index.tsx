import { ThemeProvider } from 'styled-components';
import { useChatTheme } from '@/hooks/useChatTheme';
import { ChatWithTwitchConnection } from './ChatWithTwitchConnection';
import { useSecret } from './useSecret';
import { useStore } from '@/store';
import * as S from './styles';


export const ChatOverlay = () => {
  const { hasError, isLoading, twitch } = useSecret();
  const hasActiveChat = useStore(s => s.activeChat !== null);
  const twitchConnectionEnabled = useStore(s => s.activeChat?.settings.allowedConnections.twitch);

  if (hasError) return (
    <S.ErrorModal>
      <h1>Stream chat overlay error</h1>
      <p>If you have recently changed your twitch password you might have to recreate the obs url at:</p>
      <em>chat.emy.dev</em>
    </S.ErrorModal>
  );

  if (isLoading) return;
  if (!hasActiveChat) return;
  if (!twitchConnectionEnabled || !twitch) return;

  return (
    <ChatOverlayWithSettings channelId={twitch.channelId} channelName={twitch.channelName}  />
  );
};

export const ChatOverlayWithSettings = ({ channelId, channelName }: { channelId: string, channelName: string}) => {
  const chatTheme = useChatTheme();

  return (
    <ThemeProvider theme={chatTheme}>
      <ChatWithTwitchConnection
        channelId={channelId}
        channelLogin={channelName}
      />
    </ThemeProvider>
  );
};
