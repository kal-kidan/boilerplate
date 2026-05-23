export type AuthUser = { _id: string; email?: string };

export interface IWelcome {
  message: string;
  code?: string;
  remaining?: number;
  limit?: number;
}

export interface IMessage {
  message: string;
  analysisId?: string;
  mode?: 'messages' | 'pitch' | 'general';
  platforms?: string[]; // e.g., ['email','linkedin','twitter','whatsapp','sms']
}

export interface ISelectPayload {
  analysisId: string;
}

export interface IContextPayload {
  analysisId: string;
  audienceType?: string; // added
  profile?: Record<string, any>;
  prompts: string[];
  conversation?: { _id: string } | null;
}

export interface ClientToServerEvents {
  'chat:message': (data: IMessage) => void;
  'chat:select': (data: ISelectPayload) => void;
  'chat:general': (data: IMessage) => void;
  'chat:messages': (data: IMessage) => void;
}

export interface IChatErrorPayload {
  analysisId: string;
  mode: 'general' | 'messages';
  code?: string;
  message?: string;
}

export interface ServerToClientEvents {
  'chat:welcome': (data: IWelcome) => void;
  'chat:message': (data: IMessage) => void;
  'chat:context': (data: IContextPayload) => void; // includes audienceType
  'chat:message:templates': (data: {
    analysisId?: string;
    templates: { angle: string; message: string }[];
    recommendation?: string;
  }) => void;
  'chat:error': (data: IChatErrorPayload) => void;
  pong: (message: string) => void;
}
