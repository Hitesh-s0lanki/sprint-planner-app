"use client";

import { useEffect, useRef } from "react";
import type { Message } from "./ideas-app-shell";
import { cn } from "@/lib/utils";
import { Loader2, Bot } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface IdeasChatMessagesProps {
  messages: Message[];
}

export function IdeasChatMessages({ messages }: IdeasChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto bg-linear-to-b flex justify-center items-center from-slate-50 via-white to-slate-100">
      <div className="flex h-full max-w-4xl flex-col gap-8 px-4 py-4 md:px-6 md:py-6 pb-32 md:pb-48">
        {messages.map((message) => {
          const isUser = message.role === "user";

          return (
            <div
              key={message.id}
              className={cn(
                "flex gap-0.5",
                isUser ? "justify-end" : "justify-start"
              )}
            >
              {!isUser && (
                <Avatar className="size-8 shrink-0 mt-1.5 ">
                  <AvatarFallback className="border bg-background">
                    <Bot className="size-4 text-black " />
                  </AvatarFallback>
                </Avatar>
              )}

              <div
                className={cn(
                  "flex max-w-[85%] flex-col gap-4 mt-0.5",
                  isUser ? "items-end" : "items-start"
                )}
              >
                <div
                  className={cn(
                    "rounded-2xl py-2 px-4 transition-all",
                    !message.isTyping && "animate-[fadeIn_0.16s_ease-out]",
                    isUser
                      ? "bg-slate-300 text-foreground rounded-br-sm rounded-tl-sm"
                      : "text-foreground rounded-bl-sm "
                  )}
                >
                  {message.isTyping && !message.content ? (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Assistant is thinking…</span>
                    </div>
                  ) : (
                    <div className="text-sm leading-normal [word-break:break-word]">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          p: ({ children }) => (
                            <p className="mb-1 last:mb-0">{children}</p>
                          ),
                          ul: ({ children }) => (
                            <ul className="mb-1 ml-4 list-disc space-y-0.5">
                              {children}
                            </ul>
                          ),
                          ol: ({ children }) => (
                            <ol className="mb-1 ml-4 list-decimal space-y-0.5">
                              {children}
                            </ol>
                          ),
                          li: ({ children }) => (
                            <li className="leading-normal">{children}</li>
                          ),
                          code: ({ className, children, ...props }) => {
                            const isInline =
                              !className || !className.includes("language-");
                            return isInline ? (
                              <code
                                className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono"
                                {...props}
                              >
                                {children}
                              </code>
                            ) : (
                              <code
                                className="block rounded-lg bg-muted p-2 text-xs font-mono overflow-x-auto"
                                {...props}
                              >
                                {children}
                              </code>
                            );
                          },
                          pre: ({ children }) => (
                            <pre className="mb-1 overflow-x-auto rounded-lg bg-muted p-2">
                              {children}
                            </pre>
                          ),
                          blockquote: ({ children }) => (
                            <blockquote className="my-1 border-l-4 border-muted-foreground/30 pl-3 italic">
                              {children}
                            </blockquote>
                          ),
                          h1: ({ children }) => (
                            <h1 className="mb-1 mt-2 text-lg font-bold first:mt-0">
                              {children}
                            </h1>
                          ),
                          h2: ({ children }) => (
                            <h2 className="mb-1 mt-2 text-base font-semibold first:mt-0">
                              {children}
                            </h2>
                          ),
                          h3: ({ children }) => (
                            <h3 className="mb-1 mt-1 text-sm font-semibold first:mt-0">
                              {children}
                            </h3>
                          ),
                          a: ({ children, href }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary underline hover:text-primary/80"
                            >
                              {children}
                            </a>
                          ),
                          strong: ({ children }) => (
                            <strong className="font-semibold">{children}</strong>
                          ),
                          em: ({ children }) => (
                            <em className="italic">{children}</em>
                          ),
                          hr: () => <hr className="my-2 border-border" />,
                          table: ({ children }) => (
                            <div className="my-1 overflow-x-auto">
                              <table className="min-w-full border-collapse border border-border">
                                {children}
                              </table>
                            </div>
                          ),
                          th: ({ children }) => (
                            <th className="border border-border bg-muted px-2 py-1 text-left font-semibold">
                              {children}
                            </th>
                          ),
                          td: ({ children }) => (
                            <td className="border border-border px-2 py-1">
                              {children}
                            </td>
                          ),
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                      {message.isTyping && (
                        <span className="ml-1 inline-block h-4 w-2 rounded-sm bg-muted-foreground/60 align-baseline animate-pulse" />
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <div ref={messagesEndRef} />

        {/*  Some extra space for the input */}
        <div className="min-h-44 md:h-40" />
      </div>
    </div>
  );
}
