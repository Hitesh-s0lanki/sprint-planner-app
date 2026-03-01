"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, X, CornerDownLeft, Lightbulb, MessageCircle, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

interface IdeasChatInputProps {
  onSend: (text: string) => void;
  isLoading?: boolean;
  placeholder?: string;
}

export function IdeasChatInput({
  onSend,
  isLoading = false,
  placeholder = "Describe your idea or ask a question…",
}: IdeasChatInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const canSend = value.trim().length > 0 && !isLoading;

  // Auto-focus textarea on mount
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Small delay to ensure the component is fully rendered
      const timeoutId = setTimeout(() => {
        textarea.focus();
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, []);

  // Refocus when loading completes
  useEffect(() => {
    if (!isLoading) {
      const textarea = textareaRef.current;
      if (textarea) {
        const timeoutId = setTimeout(() => {
          textarea.focus();
        }, 0);
        return () => clearTimeout(timeoutId);
      }
    }
  }, [isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!canSend) return;
    onSend(value.trim());
    setValue("");
  };

  const handleQuickAction = (message: string) => {
    setValue(message);
    setTimeout(() => {
      const textarea = textareaRef.current;
      if (textarea) {
        textarea.focus();
      }
    }, 0);
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 z-10  backdrop-blur-md p-4 sm:p-6">
      {/* Suggested Messages Quick Actions Buttons */}
      {!value.trim() && (
        <div className="mx-auto mb-3 max-w-3xl">
          <QuickActionSuggestions onAction={handleQuickAction} />
        </div>
      )}

      <div className="mx-auto max-w-3xl">
        <form
          onSubmit={handleSubmit}
          action="#"
          className="rounded-2xl border-2 border-slate-300 bg-background shadow-sm"
        >
          <div className="px-4 pt-3">
            <Textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => setValue(e.currentTarget.value)}
              disabled={isLoading}
              placeholder={placeholder}
              className={cn(
                "h-[72px] overflow-y-auto resize-none border-0 bg-transparent shadow-none",
                "focus-visible:ring-0 focus-visible:ring-offset-0",
                "text-base leading-6",
                "placeholder:text-muted-foreground disabled:opacity-50"
              )}
              onKeyDown={(e) => {
                if ((e.nativeEvent as { isComposing?: boolean })?.isComposing)
                  return;
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  (
                    e.currentTarget.form as HTMLFormElement | null
                  )?.requestSubmit();
                }
              }}
            />
          </div>

          <div className="flex items-center justify-between px-3 pb-3 pt-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-9 rounded-md hover:bg-muted"
              aria-label="Add attachment"
            >
              <Plus className="size-4" />
            </Button>

            <Button
              type="submit"
              disabled={!canSend}
              size="icon"
              className={cn(
                "size-8 rounded-md shadow-sm transition-all",
                isLoading
                  ? "bg-white text-black hover:bg-white/90"
                  : "bg-primary text-primary-foreground hover:bg-primary/90",
                !canSend && "opacity-50"
              )}
            >
              {isLoading ? (
                <Spinner className="size-4" />
              ) : canSend ? (
                <CornerDownLeft className="size-4" />
              ) : (
                <X className="size-4" />
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface QuickActionSuggestionsProps {
  onAction: (message: string) => void;
}

const suggestions = [
  {
    label: "Help me explain my idea",
    icon: Lightbulb,
    message: "Help me articulate my idea clearly.",
  },
  {
    label: "Suggest a user persona",
    icon: MessageCircle,
    message: "Suggest a target user persona for my idea.",
  },
  {
    label: "Generate competitor list",
    icon: Target,
    message: "Generate a list of competitors for this idea.",
  },
];

function QuickActionSuggestions({ onAction }: QuickActionSuggestionsProps) {
  const isMobile = useIsMobile();
  // Show only 2 suggestions on mobile, all 3 on desktop
  const displayedSuggestions = isMobile ? suggestions.slice(0, 1) : suggestions;

  return (
    <div className="flex flex-wrap gap-2">
      {displayedSuggestions.map((item) => (
        <Button
          key={item.label}
          variant="outline"
          size="sm"
          onClick={() => onAction(item.message)}
          className="rounded-full text-xs flex items-center gap-1.5 bg-white hover:bg-slate-50 border-slate-200"
        >
          <item.icon className="h-3 w-3 opacity-70" />
          {item.label}
        </Button>
      ))}
    </div>
  );
}
