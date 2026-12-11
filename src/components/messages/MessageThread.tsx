"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface ThreadMessage {
  id: string;
  senderId: string;
  body: string;
}

interface MessageThreadProps {
  messages: ThreadMessage[];
  currentUserId: string;
}

export function MessageThread({ messages, currentUserId }: MessageThreadProps) {
  if (messages.length === 0) {
    return (
      <p className="text-sm text-ink-soft">
        Розмова ще не почалась. Напишіть перше повідомлення.
      </p>
    );
  }

  return (
    <>
      {messages.map((message, index) => {
        const isMine = message.senderId === currentUserId;
        return (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25, delay: Math.min(index, 20) * 0.02, ease: [0.16, 1, 0.3, 1] }}
            className={cn("max-w-[75%] rounded-2xl px-4 py-2 text-sm", {
              "self-end bg-clay text-white": isMine,
              "self-start bg-cream-deep text-ink": !isMine,
            })}
          >
            {message.body}
          </motion.div>
        );
      })}
    </>
  );
}
