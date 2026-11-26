"use client";

import { useState, useEffect } from "react";
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  ChevronDown,
  Info,
  Lightbulb,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { getAIInsights } from "@/app/actions/getAIInsights";
import { generateInsightAnswer } from "@/app/actions/generateInsightAnswer";

interface InsightData {
  id: string;
  type: "warning" | "info" | "success" | "tip";
  title: string;
  message: string;
  action?: string;
  confidence?: number;
}

interface AIAnswer {
  insightId: string;
  answer: string;
  isLoading: boolean;
}

const insightStyles: Record<string, { icon: typeof Bot; tone: string }> = {
  warning: { icon: AlertTriangle, tone: "text-amber-400 bg-amber-500/12 border-amber-400/25" },
  success: { icon: CheckCircle2, tone: "text-emerald-400 bg-emerald-500/12 border-emerald-400/25" },
  tip: { icon: Lightbulb, tone: "text-blue-300 bg-blue-500/12 border-blue-400/25" },
  info: { icon: Info, tone: "text-sky-300 bg-sky-500/12 border-sky-400/25" },
};

const AIInsights = () => {
  const [insights, setInsights] = useState<InsightData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [aiAnswers, setAiAnswers] = useState<AIAnswer[]>([]);

  const loadInsights = async () => {
    setIsLoading(true);
    try {
      const newInsights = await getAIInsights();
      setInsights(newInsights);
      setLastUpdated(new Date());
    } catch (error) {
      console.error("AIInsights: failed to load insights:", error);
      setInsights([
        {
          id: "fallback-1",
          type: "info",
          title: "AI temporarily unavailable",
          message:
            "We're working to restore AI insights. Please check back soon.",
          action: "Try again later",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = async (insight: InsightData) => {
    if (!insight.action) return;
    const existingAnswer = aiAnswers.find((a) => a.insightId === insight.id);
    if (existingAnswer) {
      setAiAnswers((prev) => prev.filter((a) => a.insightId !== insight.id));
      return;
    }

    setAiAnswers((prev) => [
      ...prev,
      { insightId: insight.id, answer: "", isLoading: true },
    ]);

    try {
      const question = `${insight.title}: ${insight.action}`;
      const answer = await generateInsightAnswer(question);

      setAiAnswers((prev) =>
        prev.map((a) =>
          a.insightId === insight.id ? { ...a, answer, isLoading: false } : a
        )
      );
    } catch {
      setAiAnswers((prev) =>
        prev.map((a) =>
          a.insightId === insight.id
            ? {
                ...a,
                answer:
                  "Sorry, I was unable to generate a detailed answer. Please try again.",
                isLoading: false,
              }
            : a
        )
      );
    }
  };

  useEffect(() => {
    loadInsights();
  }, []);

  const formatLastUpdated = () => {
    if (!lastUpdated) return "Loading...";
    const diffMins = Math.floor((Date.now() - lastUpdated.getTime()) / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return lastUpdated.toLocaleDateString();
  };

  return (
    <section className="card-3d p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="icon-3d h-10 w-10 shrink-0 rounded-xl">
            <Bot className="h-5 w-5" />
          </span>
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-[var(--text-strong)] sm:text-xl">
              AI insights
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-soft)]">
              {isLoading
                ? "Analysing your spending..."
                : `Updated ${formatLastUpdated()}`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={loadInsights}
          disabled={isLoading}
          className="btn-ghost-3d px-3 py-2 text-xs"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </div>

      <div className="hairline my-5" />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="surface-inset animate-pulse p-4"
              aria-hidden="true"
            >
              <div className="mb-3 h-2.5 w-2/3 rounded bg-[var(--panel-border)]" />
              <div className="mb-2 h-2.5 w-full rounded bg-[var(--panel-border)]/70" />
              <div className="h-2.5 w-1/2 rounded bg-[var(--panel-border)]/50" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {insights.map((insight) => {
            const currentAnswer = aiAnswers.find(
              (a) => a.insightId === insight.id
            );
            const style = insightStyles[insight.type] ?? insightStyles.info;
            const Icon = style.icon;

            return (
              <article
                key={insight.id}
                className="surface-inset group p-4 transition-colors duration-200 hover:border-blue-400/35"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${style.tone}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-[var(--text-strong)]">
                      {insight.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-soft)]">
                      {insight.message}
                    </p>

                    {insight.action && (
                      <button
                        type="button"
                        onClick={() => handleActionClick(insight)}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-blue-500/12 px-2.5 py-1.5 text-[11px] font-semibold text-blue-300 transition-colors hover:bg-blue-500/20"
                      >
                        {currentAnswer
                          ? currentAnswer.isLoading
                            ? "Loading..."
                            : "Hide answer"
                          : insight.action}
                        <ChevronDown
                          className={`h-3 w-3 transition-transform duration-200 ${
                            currentAnswer ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}

                    {currentAnswer && (
                      <div className="mt-3 rounded-xl border border-[var(--hairline)] bg-[var(--field-bg)] p-3">
                        <div className="mb-1.5 flex items-center gap-1.5">
                          <Bot className="h-3.5 w-3.5 text-blue-400" />
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-300">
                            AI answer
                          </span>
                        </div>
                        {currentAnswer.isLoading ? (
                          <p className="animate-pulse text-xs text-[var(--text-soft)]">
                            Generating answer...
                          </p>
                        ) : (
                          <p className="text-xs leading-relaxed text-[var(--text-strong)]/90">
                            {currentAnswer.answer}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default AIInsights;
