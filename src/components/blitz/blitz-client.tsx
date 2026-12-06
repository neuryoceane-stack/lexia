"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BackLink } from "@/components/back-link";
import { Loader2, RefreshCw, Zap, Flame } from "lucide-react";

const BLITZ_DURATION_SEC = 30;
const POINTS_PER_CORRECT = 10;
const CORRECT_FEEDBACK_MS = 300;
const WRONG_FEEDBACK_MS = 600;

const BLITZ_VIOLET = "#6C3FC8";
const BLITZ_GOLD = "#F5A623";
const BLITZ_GREEN = "#1D9E75";
const BLITZ_PAGE_BG = "#F8F7FF";
const BLITZ_WRONG_SOFT = "#E8B4B0";

type BlitzQuestion = {
  wordId: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
};

type ScreenPhase =
  | "loading"
  | "not_enough_words"
  | "error"
  | "home"
  | "playing"
  | "ended";

type ChoiceState = "idle" | "correct" | "wrong";

function comboMultiplier(streak: number): number {
  if (streak >= 10) return 4;
  if (streak >= 6) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function BlitzClient() {
  const [phase, setPhase] = useState<ScreenPhase>("loading");
  const [questions, setQuestions] = useState<BlitzQuestion[]>([]);
  const [loadError, setLoadError] = useState("");

  const [questionIndex, setQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(BLITZ_DURATION_SEC);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxMultiplier, setMaxMultiplier] = useState(1);
  const [currentMultiplier, setCurrentMultiplier] = useState(1);

  const [choiceStates, setChoiceStates] = useState<ChoiceState[]>(["idle", "idle", "idle"]);
  const [inputLocked, setInputLocked] = useState(false);

  const phaseRef = useRef(phase);
  const inputLockedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const feedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    inputLockedRef.current = inputLocked;
  }, [inputLocked]);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const clearFeedbackTimeout = useCallback(() => {
    if (feedbackTimeoutRef.current) {
      clearTimeout(feedbackTimeoutRef.current);
      feedbackTimeoutRef.current = null;
    }
  }, []);

  const endGame = useCallback(() => {
    clearTimer();
    clearFeedbackTimeout();
    phaseRef.current = "ended";
    setInputLocked(false);
    inputLockedRef.current = false;
    setPhase("ended");
  }, [clearTimer, clearFeedbackTimeout]);

  const fetchQuestions = useCallback(async (): Promise<ScreenPhase> => {
    setLoadError("");
    try {
      const res = await fetch("/api/blitz/questions");
      if (!res.ok) {
        setLoadError("Impossible de charger les questions. Vérifie ta connexion.");
        return "error";
      }
      const data = (await res.json()) as {
        questions?: BlitzQuestion[];
        reason?: string;
      };
      if (data.reason === "not_enough_words" || !data.questions?.length) {
        setQuestions([]);
        return "not_enough_words";
      }
      setQuestions(data.questions);
      return "home";
    } catch {
      setLoadError("Impossible de charger les questions. Vérifie ta connexion.");
      return "error";
    }
  }, []);

  const loadInitial = useCallback(async () => {
    setPhase("loading");
    const next = await fetchQuestions();
    setPhase(next);
  }, [fetchQuestions]);

  useEffect(() => {
    void loadInitial();
    return () => {
      clearTimer();
      clearFeedbackTimeout();
    };
  }, [loadInitial, clearTimer, clearFeedbackTimeout]);

  const resetSessionStats = useCallback(() => {
    setQuestionIndex(0);
    setTimeLeft(BLITZ_DURATION_SEC);
    setScore(0);
    setCorrectCount(0);
    setWrongCount(0);
    setStreak(0);
    setMaxMultiplier(1);
    setCurrentMultiplier(1);
    setChoiceStates(["idle", "idle", "idle"]);
    setInputLocked(false);
    inputLockedRef.current = false;
  }, []);

  const startGame = useCallback(() => {
    resetSessionStats();
    phaseRef.current = "playing";
    setPhase("playing");
    clearTimer();
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [resetSessionStats, clearTimer, endGame]);

  const goToNextQuestion = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    setChoiceStates(["idle", "idle", "idle"]);
    setInputLocked(false);
    inputLockedRef.current = false;
    if (questions.length === 0) return;
    setQuestionIndex((i) => (i + 1) % questions.length);
  }, [questions.length]);

  const handleChoice = useCallback(
    (choiceIndex: number) => {
      if (phaseRef.current !== "playing") return;
      if (inputLockedRef.current) return;
      if (questions.length === 0) return;

      const question = questions[questionIndex];
      if (!question) return;

      const isCorrect = choiceIndex === question.correctIndex;
      setInputLocked(true);
      inputLockedRef.current = true;
      clearFeedbackTimeout();

      if (isCorrect) {
        setStreak((prevStreak) => {
          const nextStreak = prevStreak + 1;
          const mult = comboMultiplier(nextStreak);
          setCurrentMultiplier(mult);
          setMaxMultiplier((m) => Math.max(m, mult));
          setScore((s) => s + POINTS_PER_CORRECT * mult);
          return nextStreak;
        });
        setCorrectCount((c) => c + 1);
        setChoiceStates(
          question.choices.map((_, i) => (i === choiceIndex ? "correct" : "idle")),
        );
        feedbackTimeoutRef.current = setTimeout(() => {
          if (phaseRef.current === "playing") {
            goToNextQuestion();
          }
        }, CORRECT_FEEDBACK_MS);
      } else {
        setStreak(0);
        setCurrentMultiplier(1);
        setWrongCount((w) => w + 1);
        setChoiceStates(
          question.choices.map((_, i) => {
            if (i === choiceIndex) return "wrong";
            if (i === question.correctIndex) return "correct";
            return "idle";
          }),
        );
        feedbackTimeoutRef.current = setTimeout(() => {
          if (phaseRef.current === "playing") {
            goToNextQuestion();
          }
        }, WRONG_FEEDBACK_MS);
      }
    },
    [questions, questionIndex, clearFeedbackTimeout, goToNextQuestion],
  );

  const handleReplay = useCallback(async () => {
    clearTimer();
    clearFeedbackTimeout();
    resetSessionStats();
    setPhase("loading");
    const next = await fetchQuestions();
    setPhase(next === "home" ? "home" : next);
  }, [clearTimer, clearFeedbackTimeout, resetSessionStats, fetchQuestions]);

  const timerProgress =
    BLITZ_DURATION_SEC > 0 ? (timeLeft / BLITZ_DURATION_SEC) * 100 : 0;

  const shellClass =
    "mx-auto flex min-h-[calc(100vh-12rem)] max-w-lg flex-col font-[family-name:var(--font-sans)]";

  if (phase === "loading") {
    return (
      <div className={shellClass} style={{ color: BLITZ_VIOLET }}>
        <BackLink href="/app">Retour</BackLink>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <Loader2 className="h-10 w-10 animate-spin" style={{ color: BLITZ_VIOLET }} />
          <p className="text-base font-medium" style={{ color: "#4F615B" }}>
            Préparation du Blitz…
          </p>
        </div>
      </div>
    );
  }

  if (phase === "not_enough_words") {
    return (
      <div className={shellClass}>
        <BackLink href="/app">Retour</BackLink>
        <div
          className="flex flex-1 flex-col items-center justify-center rounded-2xl border px-6 py-10 text-center"
          style={{ backgroundColor: BLITZ_PAGE_BG, borderColor: "#E2DCF5" }}
        >
          <p className="text-lg font-medium text-[#12332B]">
            Ajoutez au moins 8 mots à votre bibliothèque pour jouer au Blitz.
          </p>
          <Link
            href="/app/familles"
            className="mt-8 inline-flex min-h-[52px] items-center justify-center rounded-[20px] px-8 text-base font-medium text-white transition hover:opacity-95"
            style={{ backgroundColor: BLITZ_VIOLET }}
          >
            Aller à la bibliothèque
          </Link>
        </div>
      </div>
    );
  }

  if (phase === "error") {
    return (
      <div className={shellClass}>
        <BackLink href="/app">Retour</BackLink>
        <div
          className="flex flex-1 flex-col items-center justify-center rounded-2xl border px-6 py-10 text-center"
          style={{ backgroundColor: BLITZ_PAGE_BG, borderColor: "#E2DCF5" }}
        >
          <p className="text-lg font-medium text-[#12332B]">{loadError}</p>
          <button
            type="button"
            onClick={() => void loadInitial()}
            className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[20px] px-8 text-base font-medium text-white transition hover:opacity-95"
            style={{ backgroundColor: BLITZ_VIOLET }}
          >
            <RefreshCw className="h-5 w-5" aria-hidden />
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  if (phase === "home") {
    return (
      <div className={shellClass} style={{ backgroundColor: "transparent" }}>
        <BackLink href="/app">Retour</BackLink>
        <div
          className="flex flex-1 flex-col items-center justify-center rounded-2xl px-6 py-12 text-center"
          style={{ backgroundColor: BLITZ_PAGE_BG }}
        >
          <Zap
            className="mb-4 h-12 w-12"
            style={{ color: BLITZ_VIOLET }}
            aria-hidden
          />
          <h1
            className="text-4xl font-medium tracking-tight"
            style={{ color: BLITZ_VIOLET, fontFamily: "var(--font-sans)" }}
          >
            Blitz
          </h1>
          <p className="mt-3 max-w-xs text-base font-normal" style={{ color: "#4F615B" }}>
            30 secondes, un maximum de mots !
          </p>
          <button
            type="button"
            onClick={startGame}
            className="mt-10 w-full max-w-xs min-h-[56px] rounded-[20px] text-lg font-medium text-white shadow-md transition hover:opacity-95 active:scale-[0.99]"
            style={{ backgroundColor: BLITZ_VIOLET }}
          >
            Jouer
          </button>
        </div>
      </div>
    );
  }

  if (phase === "ended") {
    return (
      <div className={shellClass}>
        <BackLink href="/app">Retour</BackLink>
        <div
          className="flex flex-1 flex-col items-center justify-center rounded-2xl px-6 py-10 text-center"
          style={{ backgroundColor: BLITZ_PAGE_BG }}
        >
          <h2 className="text-2xl font-medium" style={{ color: BLITZ_VIOLET }}>
            Temps écoulé !
          </h2>
          <p
            className="mt-6 text-5xl font-medium tabular-nums"
            style={{ color: BLITZ_VIOLET }}
          >
            {score}
          </p>
          <p className="mt-1 text-sm font-normal" style={{ color: "#4F615B" }}>
            points
          </p>
          <ul className="mt-8 w-full max-w-xs space-y-2 text-left text-base font-normal" style={{ color: "#12332B" }}>
            <li className="flex justify-between rounded-xl bg-white px-4 py-3">
              <span>Bonnes réponses</span>
              <span className="font-medium" style={{ color: BLITZ_GREEN }}>
                {correctCount}
              </span>
            </li>
            <li className="flex justify-between rounded-xl bg-white px-4 py-3">
              <span>Mauvaises réponses</span>
              <span className="font-medium text-[#9C1F18]">{wrongCount}</span>
            </li>
            <li className="flex justify-between rounded-xl bg-white px-4 py-3">
              <span>Combo max</span>
              <span
                className="inline-flex items-center gap-1 font-medium"
                style={{ color: BLITZ_GOLD }}
              >
                <Flame className="h-4 w-4" aria-hidden />×{maxMultiplier}
              </span>
            </li>
          </ul>
          <button
            type="button"
            onClick={() => void handleReplay()}
            className="mt-10 w-full max-w-xs min-h-[60px] rounded-[20px] text-xl font-medium text-white shadow-md transition hover:opacity-95"
            style={{ backgroundColor: BLITZ_VIOLET }}
          >
            Rejouer
          </button>
        </div>
      </div>
    );
  }

  const question = questions[questionIndex];
  if (!question) {
    return null;
  }

  return (
    <div
      className={`${shellClass} gap-4 pb-8`}
      style={{ backgroundColor: BLITZ_PAGE_BG }}
    >
      <BackLink href="/app">Retour</BackLink>

      <div className="rounded-2xl bg-white px-4 py-4 shadow-sm" style={{ borderRadius: 14 }}>
        <div className="mb-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium" style={{ color: "#4F615B" }}>
              Temps
            </span>
            <span
              className="text-lg font-medium tabular-nums"
              style={{ color: timeLeft <= 5 ? "#9C1F18" : BLITZ_VIOLET }}
            >
              {timeLeft}s
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium" style={{ color: "#4F615B" }}>
              Score
            </span>
            <span className="text-lg font-medium tabular-nums" style={{ color: BLITZ_VIOLET }}>
              {score}
            </span>
            <span
              className="inline-flex min-h-[32px] items-center gap-1 rounded-full px-3 text-sm font-medium text-[#12332B]"
              style={{ backgroundColor: BLITZ_GOLD }}
              aria-label={`Combo fois ${currentMultiplier}`}
            >
              <Flame className="h-4 w-4" aria-hidden />×{currentMultiplier}
            </span>
          </div>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: "#E8E4F8" }}
        >
          <div
            className="h-full rounded-full transition-[width] duration-1000 ease-linear"
            style={{ width: `${timerProgress}%`, backgroundColor: BLITZ_VIOLET }}
          />
        </div>
      </div>

      <div
        className="flex min-h-[140px] flex-col items-center justify-center rounded-2xl border bg-white px-4 py-8 text-center shadow-sm"
        style={{ borderColor: "#E2DCF5", borderRadius: 16 }}
      >
        <p className="text-3xl font-medium leading-snug sm:text-4xl" style={{ color: "#12332B" }}>
          {question.prompt}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {question.choices.map((choice, i) => {
          const state = choiceStates[i];
          let bg = "#FFFFFF";
          let border = "#E2DCF5";
          let text = "#12332B";
          if (state === "correct") {
            bg = `${BLITZ_GREEN}22`;
            border = BLITZ_GREEN;
            text = "#0F4D35";
          } else if (state === "wrong") {
            bg = BLITZ_WRONG_SOFT;
            border = "#C48A86";
            text = "#7A2E28";
          }
          return (
            <button
              key={`${question.wordId}-${i}-${choice}`}
              type="button"
              disabled={inputLocked}
              onClick={() => handleChoice(i)}
              className="min-h-[56px] w-full rounded-2xl border-2 px-4 py-3 text-left text-base font-medium transition disabled:opacity-90"
              style={{
                backgroundColor: bg,
                borderColor: border,
                color: text,
                borderRadius: 14,
              }}
            >
              {choice}
            </button>
          );
        })}
      </div>
    </div>
  );
}