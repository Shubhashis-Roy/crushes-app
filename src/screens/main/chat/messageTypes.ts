// messageTypes.ts
// ------------------------------------------------------------
// Full message interface for Ultra Mode Instagram DM chat
// ------------------------------------------------------------

export type MessageType =
  | "text"
  | "image"
  | "video"
  | "audio"
  | "sticker"
  | "file";

export interface Reaction {
  emoji: string;
  userId: string;
  time: number;
}

// ✔ Reply info must contain sentByMe (your UI checks this)
export interface ReplyInfo {
  id: string;
  text?: string;
  type?: MessageType;
  senderName?: string;
  sentByMe: boolean;     // <-- REQUIRED (fixes TS error)
}

export interface Message {
  id: string;
  type: MessageType;

  text?: string;

  // ---------- MEDIA ----------
  imageUrl?: string;
  videoUrl?: string;
  fileUrl?: string;
  fileName?: string;

  // ---------- AUDIO ----------
  audioUrl?: string;
  audioDuration?: number;

  // ---------- STICKERS ----------
  stickerUrl?: string;

  // ---------- SENDER ----------
  sentByMe: boolean;

  // ---------- META ----------
  time: string;
  seen: boolean;

  forwarded?: boolean;
  starred?: boolean;

  // ---------- REPLY ----------
  replyTo?: ReplyInfo | null;

  // ---------- REACTIONS ----------
  reactions?: Reaction[];

  // ---------- SYSTEM ----------
  createdAt: number;
}
