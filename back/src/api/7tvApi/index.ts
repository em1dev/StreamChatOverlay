import { logger } from '../../logger';
import { ApiResponse, ChatEmote } from '../../types';

interface SevenTVEmoteResponse {
  id: string,
  name: string,
  emotes: Array<SevenTVEmote>,
}

interface SevenTVUserEmoteResponse {
  id: string,
  username: string,
  emote_set?: {
    emotes: Array<SevenTVEmote>
  } | null
}

interface SevenTVEmote {
  id: string,
  name: string,
  data: {
    animated: boolean,
    listed: boolean,
    host: {
      url: string,
      files: Array<{
        name: string,
        static_name: string,
        width: number,
        height: number,
        frame_count: number,
        size: number,
        format: string
      }>
    }
  }
}

const getUserEmotes = async (userId: string): Promise<SevenTVEmote[]> => {
  const resp = await fetchApi<SevenTVUserEmoteResponse>(`https://7tv.io/v3/users/twitch/${userId}`);
  if (resp.data) {
    return resp.data.emote_set?.emotes ?? [];
  }

  if (resp.error?.status == 404) {
    // user does not have 7tv account
    return [];
  }

  if (resp.error) {
    logger.error(resp, `Error while fetching 7tv user emotes for ${userId}`);
  }
  return [];
};

const getGlobalEmotes = async (): Promise<SevenTVEmote[]> => {
  const resp = await fetchApi<SevenTVEmoteResponse>('https://7tv.io/v3/emote-sets/global');
  if (resp.error) {
    logger.error(resp, 'Error while fetching 7tv global emotes for');
    return [];
  }
  return resp?.data?.emotes ?? [];
};

const get7TVEmotes = async (userId: string) => {
  const emoteRequest = await Promise.all([getGlobalEmotes(), getUserEmotes(userId)]);

  return emoteRequest.flatMap(emotes => emotes.map(emote => ({
    id: emote.id,
    type: '7TV',
    code: emote.name,
    animated: emote.data.animated,
    url1x: 'http:' + emote.data.host.url + '/' + emote.data.host.files[0]?.name,
    url2x: 'http:' + emote.data.host.url + '/' + emote.data.host.files[1]?.name,
    url3x: 'http:' + emote.data.host.url + '/' + emote.data.host.files[2]?.name,
  } satisfies ChatEmote)));
};

const fetchApi = async <T>(url:string):Promise<ApiResponse<T>> => {
  const resp = await fetch(url, {
    headers: new Headers({
      'content-type': 'application/json',
    })
  });
  if (!resp.ok) {
    try {
      const errorMsg = await resp.text();
      return {
        error: {
          status: resp.status,
          description: `7TV API error, ${errorMsg}`
        }
      };
    } catch {
      // handled with generic error
    }
    return {
      error: { status: resp.status, description: '7TV API error' }
    };
  }

  const data = await resp.json() as T;
  return { data };
};

export { get7TVEmotes };
