import React, { useEffect, useRef, useState } from 'react';
import { Bot, LoaderCircle, MessageCircle, RotateCcw, Send, Sparkles, X } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

const initialAssistantMessage: ChatMessage = {
  role: 'assistant',
  text: 'Hi! I can help with garden ideas, plant choices and things to consider for a space in Kerala. What are you working on?',
};

const starterQuestions = [
  'Which plants suit a sunny Kerala garden?',
  'How can I make a small courtyard feel bigger?',
  'What should I consider before adding a water feature?',
];

const requestTimeoutMs = 30_000;

interface GardenAssistantProps {
  onClose: () => void;
}

export const GardenAssistant: React.FC<GardenAssistantProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([initialAssistantMessage]);
  const [question, setQuestion] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);
  const conversationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const conversation = conversationRef.current;
    conversation?.scrollTo({ top: conversation.scrollHeight, behavior: 'smooth' });
  }, [messages, isSending]);

  const askAssistant = async (text: string, isRetry = false) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    const baseMessages =
      isRetry && messages[messages.length - 1]?.role === 'user'
        ? messages.slice(0, -1)
        : messages;
    const nextMessages = [...baseMessages, { role: 'user' as const, text: trimmed }];

    setMessages(nextMessages);
    if (!isRetry) setQuestion('');
    setError('');
    setFailedPrompt(null);
    setIsSending(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), requestTimeoutMs);

    try {
      const response = await fetch('/api/assistant-chat', {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages.slice(-12) }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';
      const rawText = await response.text();
      let result: unknown = null;
      if (rawText) {
        try {
          result = JSON.parse(rawText);
        } catch {
          result = null;
        }
      }

      if (!contentType.includes('application/json') || result === null) {
        throw new Error('The assistant service is still warming up or unreachable. Please try again.');
      }

      const errorMessage =
        result && typeof result === 'object' && 'error' in result && typeof result.error === 'string'
          ? result.error
          : null;
      if (!response.ok) {
        throw new Error(errorMessage || 'The assistant could not reply. Please try again.');
      }
      const reply =
        result && typeof result === 'object' && 'reply' in result && typeof result.reply === 'string'
          ? result.reply
          : '';
      if (!reply.trim()) {
        throw new Error('The assistant returned an empty reply. Please try again.');
      }
      setMessages((current) => [...current, { role: 'assistant', text: reply }]);
    } catch (requestError) {
      setFailedPrompt(trimmed);
      setError(
        controller.signal.aborted
          ? 'The assistant is taking too long to respond. Please try again.'
          : requestError instanceof Error
            ? requestError.message
            : 'The assistant could not reply. Please try again.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  const resetChat = () => {
    if (isSending) return;
    setMessages([initialAssistantMessage]);
    setQuestion('');
    setError('');
    setFailedPrompt(null);
  };

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="garden-assistant-heading"
      className="garden-assistant-panel overflow-hidden rounded-3xl border border-[var(--site-line)] bg-white shadow-[0_16px_50px_rgba(31,58,44,0.18)]"
    >
      <div className="flex items-center justify-between gap-3 bg-[var(--site-green)] px-4 py-3.5 text-[var(--site-cream)]">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--site-cream)] text-[var(--site-green)]">
            <Bot className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#d9c3a5]">
              <Sparkles className="h-3 w-3" />
              Garden guidance
            </p>
            <h2
              id="garden-assistant-heading"
              className="mt-0.5 text-sm font-semibold"
            >
              Garden assistant
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 1 && (
            <button
              type="button"
              onClick={resetChat}
              disabled={isSending}
              aria-label="Reset conversation"
              title="New conversation"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close garden assistant"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="mb-3 flex items-center gap-2 text-[10px] text-[var(--site-muted)]">
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          AI guidance · No final prices or site guarantees
        </div>
          <div
            role="log"
            aria-label="Garden assistant conversation"
            aria-live="polite"
            ref={conversationRef}
            className="flex max-h-72 min-h-44 flex-col gap-3 overflow-y-auto rounded-2xl bg-[var(--site-cream)] p-4"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-5 ${
                  message.role === 'user'
                    ? 'self-end rounded-br-sm bg-[var(--site-green)] text-white'
                    : 'self-start rounded-bl-sm border border-[var(--site-line)] bg-white text-[var(--site-ink)]'
                }`}
              >
                {message.text}
              </div>
            ))}
            {isSending && (
              <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-[var(--site-line)] bg-white px-3.5 py-2.5 text-xs text-[var(--site-muted)]">
                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                Thinking through your garden…
              </div>
            )}
          </div>

          {messages.length === 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {starterQuestions.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  disabled={isSending}
                  onClick={() => void askAssistant(starter)}
                  className="rounded-full border border-[var(--site-line)] px-3 py-1.5 text-[10px] font-semibold text-[var(--site-muted)] transition hover:border-[var(--site-green-light)] hover:text-[var(--site-green)] disabled:opacity-50"
                >
                  {starter}
                </button>
              ))}
            </div>
          )}

          {error && (
            <div role="alert" className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#904b33]/25 bg-[#fff8f5] px-3 py-2 text-xs leading-5 text-[var(--site-terracotta)]">
              <span className="flex-1">{error}</span>
              {failedPrompt && (
                <button
                  type="button"
                  onClick={() => void askAssistant(failedPrompt, true)}
                  disabled={isSending}
                  className="inline-flex items-center gap-1 rounded-full border border-[#904b33]/35 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#904b33] transition hover:bg-[#904b33] hover:text-white disabled:opacity-50"
                >
                  <RotateCcw className="h-3 w-3" />
                  Retry
                </button>
              )}
            </div>
          )}

          <form
            className="mt-4 flex items-center gap-2 rounded-full border border-[var(--site-line)] bg-white p-1.5 pl-4 focus-within:border-[var(--site-green)] focus-within:ring-2 focus-within:ring-[var(--site-sage)]"
            onSubmit={(event) => {
              event.preventDefault();
              void askAssistant(question);
            }}
          >
            <label className="sr-only" htmlFor="garden-assistant-question">
              Ask a garden question
            </label>
            <input
              id="garden-assistant-question"
              type="text"
              maxLength={1000}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask a question about your garden…"
              disabled={isSending}
              className="min-w-0 flex-1 bg-transparent py-2 text-xs text-[var(--site-ink)] outline-none placeholder:text-stone-400 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !question.trim()}
              aria-label="Send question"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--site-green)] text-white transition hover:bg-[var(--site-green-light)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {isSending ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </button>
          </form>
      </div>
    </section>
  );
};
