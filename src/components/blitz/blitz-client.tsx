"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BackLink } from "@/components/back-link";
import {
  Check,
  Loader2,
  Music,
  RefreshCw,
  Timer,
  Flame,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  LanguagePill,
  languageShort,
} from "@/app/(app)/app/revision/revision-ui";
import {
  blitzComboMilestoneForStreak,
  getBlitzAudio,
  readBlitzMusicEnabled,
  readBlitzSoundsEnabled,
  writeBlitzMusicEnabled,
  writeBlitzSoundsEnabled,
} from "@/lib/blitz-audio";

type BlitzLanguageOption = {
  code: string;
  wordCount: number;
};

const BLITZ_DURATION_SEC = 30;
const POINTS_PER_CORRECT = 10;
const CORRECT_FEEDBACK_MS = 300;
const WRONG_FEEDBACK_MS = 600;

const headingStyle = {
  fontFamily: "var(--font-heading)",
  fontWeight: 700,
  color: "var(--ink)",
} as const;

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
  /** Ids des mots déjà tirés depuis l’ouverture de la page (rejouer les exclut). */
  const [posedWordIds, setPosedWordIds] = useState<string[]>([]);
  const [availableLanguages, setAvailableLanguages] = useState<BlitzLanguageOption[]>(
    [],
  );
  const [selectedLang, setSelectedLang] = useState<string | null>(null);
  const [questionsLoading, setQuestionsLoading] = useState(false);
  const [soundsEnabled, setSoundsEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [audioPrefsLoaded, setAudioPrefsLoaded] = useState(false);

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
    const audio = getBlitzAudio();
    audio.stopMusicWithFade(0.55);
    audio.playGameEnd();
    phaseRef.current = "ended";
    setInputLocked(false);
    inputLockedRef.current = false;
    setPhase("ended");
  }, [clearTimer, clearFeedbackTimeout]);

  const fetchQuestions = useCallback(
    async (
      lang: string,
      excludeIds: readonly string[] = [],
    ): Promise<"ok" | "not_enough_words" | "error"> => {
      setLoadError("");
      try {
        const params = new URLSearchParams();
        params.set("lang", lang);
        if (excludeIds.length > 0) {
          params.set("exclude", excludeIds.join(","));
        }
        const res = await fetch(`/api/blitz/questions?${params.toString()}`);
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
        const newIds = data.questions.map((q) => q.wordId);
        setPosedWordIds((prev) => {
          const merged = new Set(prev);
          for (const id of newIds) {
            merged.add(id);
          }
          return [...merged];
        });
        return "ok";
      } catch {
        setLoadError("Impossible de charger les questions. Vérifie ta connexion.");
        return "error";
      }
    },
    [],
  );

  const loadLanguages = useCallback(async (): Promise<ScreenPhase> => {
    setLoadError("");
    try {
      const res = await fetch("/api/blitz/languages");
      if (!res.ok) {
        setLoadError("Impossible de charger les langues. Vérifie ta connexion.");
        return "error";
      }
      const data = (await res.json()) as { languages?: BlitzLanguageOption[] };
      const languages = data.languages ?? [];
      setAvailableLanguages(languages);
      if (languages.length === 0) {
        return "not_enough_words";
      }
      return "home";
    } catch {
      setLoadError("Impossible de charger les langues. Vérifie ta connexion.");
      return "error";
    }
  }, []);

  const loadInitial = useCallback(async () => {
    setPhase("loading");
    setSelectedLang(null);
    setQuestions([]);
    const langPhase = await loadLanguages();
    if (langPhase !== "home") {
      setPhase(langPhase);
      return;
    }
    setPhase("home");
  }, [loadLanguages]);

  const selectLanguage = useCallback(
    async (code: string) => {
      setSelectedLang(code);
      setQuestionsLoading(true);
      const result = await fetchQuestions(code);
      setQuestionsLoading(false);
      if (result === "not_enough_words") {
        setPhase("not_enough_words");
      } else if (result === "error") {
        setPhase("error");
      }
    },
    [fetchQuestions],
  );

  useEffect(() => {
    if (phase !== "home" || availableLanguages.length !== 1 || selectedLang) {
      return;
    }
    void selectLanguage(availableLanguages[0].code);
  }, [phase, availableLanguages, selectedLang, selectLanguage]);

  useEffect(() => {
    void loadInitial();
    return () => {
      clearTimer();
      clearFeedbackTimeout();
    };
  }, [loadInitial, clearTimer, clearFeedbackTimeout]);

  useEffect(() => {
    const audio = getBlitzAudio();
    setSoundsEnabled(readBlitzSoundsEnabled());
    setMusicEnabled(readBlitzMusicEnabled());
    setAudioPrefsLoaded(true);
    return () => {
      audio.stopMusicWithFade(0.1);
      audio.dispose();
    };
  }, []);

  useEffect(() => {
    if (!audioPrefsLoaded) return;
    const audio = getBlitzAudio();
    audio.setSoundsEnabled(soundsEnabled);
    audio.setMusicEnabled(musicEnabled);
  }, [audioPrefsLoaded, soundsEnabled, musicEnabled]);

  useEffect(() => {
    const onVisibility = () => {
      const audio = getBlitzAudio();
      if (document.visibilityState === "hidden") {
        audio.pauseMusicForVisibility();
      } else {
        audio.resumeMusicFromVisibility();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    const audio = getBlitzAudio();
    audio.setGameTimeLeft(timeLeft);
    if (timeLeft <= 5 && timeLeft > 0) {
      audio.playTick();
    }
  }, [phase, timeLeft]);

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
    void getBlitzAudio()
      .ensureRunning()
      .then(() => {
        getBlitzAudio().startMusic();
      });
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
        const audio = getBlitzAudio();
        setStreak((prevStreak) => {
          const nextStreak = prevStreak + 1;
          const mult = comboMultiplier(nextStreak);
          const multLevel = Math.min(4, Math.max(1, mult)) as 1 | 2 | 3 | 4;
          audio.playCorrect(multLevel);
          const milestone = blitzComboMilestoneForStreak(nextStreak);
          if (milestone !== null) {
            audio.playComboMilestone(milestone);
          }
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
        getBlitzAudio().playWrong();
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
    if (!selectedLang) {
      setPhase("home");
      return;
    }
    setPhase("loading");
    const result = await fetchQuestions(selectedLang, posedWordIds);
    setPhase(
      result === "ok" ? "home" : result === "error" ? "error" : "not_enough_words",
    );
  }, [
    clearTimer,
    clearFeedbackTimeout,
    resetSessionStats,
    fetchQuestions,
    posedWordIds,
    selectedLang,
  ]);

  const timerProgress =
    BLITZ_DURATION_SEC > 0 ? (timeLeft / BLITZ_DURATION_SEC) * 100 : 0;

  const shellClass =
    "mx-auto flex min-h-[calc(100vh-12rem)] max-w-lg flex-col font-[family-name:var(--font-sans)] max-md:pb-[calc(76px+5.5rem+env(safe-area-inset-bottom,0px))]";

  const cardSurfaceClass =
    "rounded-[20px] border border-line bg-surface px-6 py-10 text-center";

  const primaryButtonClass =
    "inline-flex w-full max-w-xs min-h-14 items-center justify-center gap-2 rounded-full bg-ink px-8 text-base font-medium text-surface transition-colors hover:bg-ink-hover";

  const audioToggleClass =
    "inline-flex h-11 w-11 min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-surface text-ink transition-colors hover:bg-page";

  const toggleSounds = useCallback(() => {
    setSoundsEnabled((prev) => {
      const next = !prev;
      writeBlitzSoundsEnabled(next);
      return next;
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      writeBlitzMusicEnabled(next);
      const audio = getBlitzAudio();
      if (next && phaseRef.current === "playing") {
        void audio.ensureRunning().then(() => {
          audio.startMusic();
        });
      }
      return next;
    });
  }, []);

  if (phase === "loading") {
    return (
      <div className={shellClass}>
        <BackLink href="/app">Retour</BackLink>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <Loader2 className="h-10 w-10 animate-spin text-ink" aria-hidden />
          <p className="text-base font-medium text-muted">Préparation du Blitz…</p>
        </div>
      </div>
    );
  }

  if (phase === "not_enough_words") {
    return (
      <div className={shellClass}>
        <BackLink href="/app">Retour</BackLink>
        <div className={`flex flex-1 flex-col items-center justify-center ${cardSurfaceClass}`}>
          <p className="text-lg font-medium text-ink">
            Ajoutez au moins 8 mots à votre bibliothèque pour jouer au Blitz.
          </p>
          <Link href="/app/familles" className={`mt-8 ${primaryButtonClass} no-underline`}>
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
        <div className={`flex flex-1 flex-col items-center justify-center ${cardSurfaceClass}`}>
          <p className="text-lg font-medium text-ink">{loadError}</p>
          <button
            type="button"
            onClick={() => void loadInitial()}
            className={`mt-8 ${primaryButtonClass}`}
          >
            <RefreshCw className="h-5 w-5" strokeWidth={1.8} aria-hidden />
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  if (phase === "home") {
    const multipleLanguages = availableLanguages.length > 1;
    const canPlay =
      Boolean(selectedLang) && questions.length > 0 && !questionsLoading;
    return (
      <div className={shellClass}>
        <BackLink href="/app">Retour</BackLink>
        <div className={`flex flex-1 flex-col items-center justify-center ${cardSurfaceClass}`}>
          <span
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
            style={{ background: "var(--mark)" }}
          >
            <Timer className="h-7 w-7 text-ink" strokeWidth={1.8} aria-hidden />
          </span>
          <h1 className="text-4xl tracking-tight" style={headingStyle}>
            Blitz
          </h1>
          <p className="mt-3 max-w-xs text-base font-normal text-muted">
            30 secondes, un maximum de mots !
          </p>
          {multipleLanguages ? (
            <fieldset className="mt-8 w-full max-w-sm border-0 p-0">
              <legend className="mb-3 text-sm font-medium text-muted">
                Choisis une langue
              </legend>
              <div className="flex flex-wrap justify-center gap-2">
                {availableLanguages.map((entry) => {
                  const active = selectedLang === entry.code;
                  const short = languageShort(entry.code);
                  return (
                    <button
                      key={entry.code}
                      type="button"
                      onClick={() => void selectLanguage(entry.code)}
                      disabled={questionsLoading && !active}
                      aria-pressed={active}
                      aria-label={short}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg p-1 transition disabled:opacity-60"
                    >
                      {active ? (
                        <span className="inline-flex h-7 items-center rounded-lg border-[1.5px] border-ink bg-mark px-2 text-[11px] font-medium tracking-wide text-ink">
                          {short}
                        </span>
                      ) : (
                        <LanguagePill code={short} />
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : selectedLang ? (
            <div className="mt-8 flex items-center gap-2 text-sm font-normal text-muted">
              <span>Langue</span>
              <LanguagePill code={languageShort(selectedLang)} />
            </div>
          ) : questionsLoading ? (
            <p className="mt-8 text-sm font-medium text-muted">Chargement des mots…</p>
          ) : null}
          <button
            type="button"
            onClick={startGame}
            disabled={!canPlay}
            className={`mt-10 ${primaryButtonClass} text-lg disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {questionsLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                Préparation…
              </>
            ) : (
              "Jouer"
            )}
          </button>
        </div>
      </div>
    );
  }

  if (phase === "ended") {
    return (
      <div className={shellClass}>
        <BackLink href="/app">Retour</BackLink>
        <div className={`flex flex-1 flex-col items-center justify-center ${cardSurfaceClass}`}>
          <h2 className="text-2xl" style={headingStyle}>
            Temps écoulé !
          </h2>
          <p className="mt-6 text-5xl tabular-nums" style={headingStyle}>
            {score}
          </p>
          <p className="mt-1 text-sm font-normal text-muted">points</p>
          <ul className="mt-8 w-full max-w-xs space-y-2 text-left text-base font-normal text-ink">
            <li className="flex justify-between rounded-[14px] border border-line bg-page px-4 py-3">
              <span>Bonnes réponses</span>
              <span className="inline-flex items-center gap-1 font-medium text-just-text">
                <Check size={16} strokeWidth={1.8} className="text-just-sign" aria-hidden />
                {correctCount}
              </span>
            </li>
            <li className="flex justify-between rounded-[14px] border border-line bg-page px-4 py-3">
              <span>Mauvaises réponses</span>
              <span className="inline-flex items-center gap-1 font-medium text-false-text">
                <X size={16} strokeWidth={1.8} className="text-false-sign" aria-hidden />
                {wrongCount}
              </span>
            </li>
            <li className="flex justify-between rounded-[14px] border border-line bg-page px-4 py-3">
              <span>Combo max</span>
              <span
                className="inline-flex min-h-8 items-center gap-1 rounded-full bg-mark px-3 text-sm font-medium text-ink"
                aria-label={`Combo maximum fois ${maxMultiplier}`}
              >
                <Flame className="h-4 w-4" strokeWidth={1.8} aria-hidden />×{maxMultiplier}
              </span>
            </li>
          </ul>
          <button
            type="button"
            onClick={() => void handleReplay()}
            className={`mt-10 ${primaryButtonClass} text-lg`}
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
    <div className={`${shellClass} gap-4`}>
      <BackLink href="/app">Retour</BackLink>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={toggleSounds}
          className={audioToggleClass}
          aria-label={soundsEnabled ? "Désactiver les sons" : "Activer les sons"}
          aria-pressed={soundsEnabled}
        >
          {soundsEnabled ? (
            <Volume2 className="h-5 w-5" strokeWidth={1.8} aria-hidden />
          ) : (
            <VolumeX className="h-5 w-5" strokeWidth={1.8} aria-hidden />
          )}
        </button>
        <button
          type="button"
          onClick={toggleMusic}
          className={audioToggleClass}
          aria-label={musicEnabled ? "Désactiver la musique" : "Activer la musique"}
          aria-pressed={musicEnabled}
        >
          <span className="relative inline-flex h-5 w-5 items-center justify-center" aria-hidden>
            <Music className="h-5 w-5" strokeWidth={1.8} />
            {!musicEnabled ? (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="h-[1.5px] w-[140%] rotate-45 rounded-full bg-ink" />
              </span>
            ) : null}
          </span>
        </button>
      </div>

      <div className="rounded-[20px] border border-line bg-surface px-4 py-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted">Temps</span>
            <span
              className={`text-lg font-medium tabular-nums ${timeLeft <= 5 ? "text-false-text" : "text-ink"}`}
            >
              {timeLeft}s
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted">Score</span>
            <span className="text-lg font-medium tabular-nums text-ink">{score}</span>
            <span
              className="inline-flex min-h-8 items-center gap-1 rounded-full bg-mark px-3 text-sm font-medium text-ink"
              aria-label={`Combo fois ${currentMultiplier}`}
            >
              <Flame className="h-4 w-4" strokeWidth={1.8} aria-hidden />×{currentMultiplier}
            </span>
          </div>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-page">
          <div
            className="h-full rounded-full bg-mark transition-[width] duration-1000 ease-linear"
            style={{ width: `${timerProgress}%` }}
          />
        </div>
      </div>

      <div className="flex min-h-[140px] flex-col items-center justify-center rounded-[20px] border border-line bg-surface px-4 py-8 text-center">
        <p className="text-3xl font-medium leading-snug text-ink sm:text-4xl">{question.prompt}</p>
      </div>

      <div className="flex flex-col gap-3">
        {question.choices.map((choice, i) => {
          const state = choiceStates[i];
          const stateClass =
            state === "correct"
              ? "border-just-sign bg-just-bg text-just-text"
              : state === "wrong"
                ? "border-false-sign bg-false-bg text-false-text"
                : "border-line bg-surface text-ink";
          return (
            <button
              key={`${question.wordId}-${i}-${choice}`}
              type="button"
              disabled={inputLocked}
              onClick={() => handleChoice(i)}
              className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-left text-base font-medium transition disabled:opacity-90 ${stateClass}`}
            >
              <span className="min-w-0 flex-1">{choice}</span>
              {state === "correct" ? (
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-just-text">
                  <Check size={18} strokeWidth={1.8} className="text-just-sign" aria-hidden />
                  Juste
                </span>
              ) : null}
              {state === "wrong" ? (
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-false-text">
                  <X size={18} strokeWidth={1.8} className="text-false-sign" aria-hidden />
                  Faux
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}