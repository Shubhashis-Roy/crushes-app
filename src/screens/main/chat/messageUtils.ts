// messageUtils.ts
// ------------------------------------------------------------
// Utility functions for messages
// ------------------------------------------------------------

import { Message, ReplyInfo, Reaction } from "./messageTypes";

export const formatTime = (timestamp: number): string => {
  const d = new Date(timestamp);
  let hrs = d.getHours();
  const mins = d.getMinutes().toString().padStart(2, "0");
  const ampm = hrs >= 12 ? "PM" : "AM";

  hrs = hrs % 12 || 12;

  return `${hrs}:${mins} ${ampm}`;
};

export const createReplyInfo = (msg: Message): ReplyInfo => ({
  id: msg.id,
  text: msg.text,
  type: msg.type,
  senderName: msg.sentByMe ? "You" : "Them",
  sentByMe: msg.sentByMe,            // <-- FIX ADDED
});

export const addReaction = (
  messages: Message[],
  messageId: string,
  reaction: Reaction
): Message[] =>
  messages.map((m) =>
    m.id === messageId
      ? {
          ...m,
          reactions: [...(m.reactions || []), reaction],
        }
      : m
  );

export const toggleStar = (messages: Message[], messageId: string): Message[] =>
  messages.map((m) =>
    m.id === messageId ? { ...m, starred: !m.starred } : m
  );

export const deleteMessages = (
  messages: Message[],
  selectedIds: string[]
): Message[] => messages.filter((m) => !selectedIds.includes(m.id));

export const findMessageById = (
  messages: Message[],
  id: string
): Message | undefined => messages.find((m) => m.id === id);
