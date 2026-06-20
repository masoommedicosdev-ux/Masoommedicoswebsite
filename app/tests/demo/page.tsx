"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Question = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
};

const LOCK_KEY = "mm_demo_test_locked";
const DURATION_SECONDS = 15 * 60;

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const QUESTION_BANK: Question[] = [
  {
    id: "q1",
    prompt: "Which part of the heart contains the SA node?",
    options: ["Left atrium", "Right atrium", "Left ventricle", "Right ventricle"],
    correctIndex: 1,
  },
  {
    id: "q2",
    prompt: "Most abundant antibody in human serum is:",
    options: ["IgA", "IgE", "IgG", "IgM"],
    correctIndex: 2,
  },
  {
    id: "q3",
    prompt: "Normal adult resting heart rate is typically:",
    options: ["20–40 bpm", "60–100 bpm", "110–140 bpm", "150–180 bpm"],
    correctIndex: 1,
  },
  {
    id: "q4",
    prompt: "Which vitamin deficiency causes scurvy?",
    options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"],
    correctIndex: 1,
  },
  {
    id: "q5",
    prompt: "Main neurotransmitter at the neuromuscular junction:",
    options: ["Dopamine", "Serotonin", "Acetylcholine", "GABA"],
    correctIndex: 2,
  },
  {
    id: "q6",
    prompt: "Which is a gram-positive cocci in clusters?",
    options: ["Staphylococcus", "Streptococcus", "Neisseria", "Vibrio"],
    correctIndex: 0,
  },
  {
    id: "q7",
    prompt: "Most common site of peptic ulcer is:",
    options: ["Esophagus", "Stomach antrum", "Duodenum (1st part)", "Jejunum"],
    correctIndex: 2,
  },
  {
    id: "q8",
    prompt: "Which organ primarily produces insulin?",
    options: ["Liver", "Pancreas", "Kidney", "Spleen"],
    correctIndex: 1,
  },
  {
    id: "q9",
    prompt: "The functional unit of the kidney is:",
    options: ["Neuron", "Nephron", "Alveolus", "Sarcomere"],
    correctIndex: 1,
  },
  {
    id: "q10",
    prompt: "Which is a beta-lactam antibiotic?",
    options: ["Azithromycin", "Ciprofloxacin", "Amoxicillin", "Doxycycline"],
    correctIndex: 2,
  },
  {
    id: "q11",
    prompt: "Largest artery in the body is:",
    options: ["Pulmonary artery", "Aorta", "Carotid artery", "Femoral artery"],
    correctIndex: 1,
  },
  {
    id: "q12",
    prompt: "First cranial nerve is:",
    options: ["Optic", "Olfactory", "Oculomotor", "Trigeminal"],
    correctIndex: 1,
  },
  {
    id: "q13",
    prompt: "Normal pH of arterial blood is approximately:",
    options: ["6.8", "7.0", "7.4", "8.0"],
    correctIndex: 2,
  },
  {
    id: "q14",
    prompt: "Which cell is responsible for myelination in CNS?",
    options: ["Schwann cell", "Oligodendrocyte", "Astrocyte", "Microglia"],
    correctIndex: 1,
  },
  {
    id: "q15",
    prompt: "Which hormone increases blood calcium levels?",
    options: ["Calcitonin", "Parathyroid hormone", "Insulin", "ADH"],
    correctIndex: 1,
  },
  {
    id: "q16",
    prompt: "The site of gas exchange in lungs is:",
    options: ["Bronchi", "Trachea", "Alveoli", "Pleura"],
    correctIndex: 2,
  },
  {
    id: "q17",
    prompt: "Which is the primary pacemaker of the heart?",
    options: ["AV node", "SA node", "Purkinje fibers", "Bundle of His"],
    correctIndex: 1,
  },
  {
    id: "q18",
    prompt: "Most common blood group worldwide is:",
    options: ["A", "B", "AB", "O"],
    correctIndex: 3,
  },
];

function formatTime(totalSeconds: number) {
  const s = Math.max(0, totalSeconds);
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

export default function DemoTestPage() {
  const [locked, setLocked] = useState(false);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [skipped, setSkipped] = useState<Record<string, boolean>>({});

  const questions = useMemo(() => shuffle(QUESTION_BANK).slice(0, 15), []);

  useEffect(() => {
    const v = typeof window !== "undefined" ? window.localStorage.getItem(LOCK_KEY) : null;
    if (v) setLocked(true);
  }, []);

  useEffect(() => {
    if (!started || submitted || locked) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(t);
  }, [locked, started, submitted]);

  useEffect(() => {
    if (!started || submitted || locked) return;
    if (secondsLeft <= 0) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, started, submitted, locked]);

  const current = questions[index];
  const currentAnswer = answers[current?.id] ?? null;

  function handleSelect(optionIndex: number) {
    setAnswers((a) => ({ ...a, [current.id]: optionIndex }));
  }

  function handleSkip() {
    setSkipped((s) => ({ ...s, [current.id]: true }));
    if (index < questions.length - 1) setIndex(index + 1);
  }

  function handleNext() {
    if (index < questions.length - 1) setIndex(index + 1);
  }

  function handleSubmit() {
    if (submitted) return;
    setSubmitted(true);
    setStarted(false);
    try {
      window.localStorage.setItem(LOCK_KEY, new Date().toISOString());
      setLocked(true);
    } catch {
      // ignore
    }
  }

  const score = useMemo(() => {
    let correct = 0;
    for (const q of questions) {
      const ans = answers[q.id];
      if (typeof ans === "number" && ans === q.correctIndex) correct++;
    }
    return correct;
  }, [answers, questions]);

  if (locked) {
    return (
      <div className="container mx-auto px-4 py-10">
        <Card className="mx-auto max-w-2xl">
          <CardContent className="p-8">
            <h1 className="text-2xl font-bold">Demo Test Locked</h1>
            <p className="mt-2 text-muted-foreground">
              You already attempted this demo test. For fairness, it can’t be taken again on this device.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="secondary">
                <Link href="/tests">Back to Tests</Link>
              </Button>
              <Button asChild>
                <Link href="/lectures">Explore Lectures</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="container mx-auto px-4 py-10">
        <Card className="mx-auto max-w-2xl">
          <CardContent className="p-8">
            <h1 className="text-2xl font-bold">Random Demo Test</h1>
            <p className="mt-2 text-muted-foreground">
              15 MCQs • 15 minutes • Next/Skip enabled • Auto-submit when time ends.
            </p>
            {submitted ? (
              <div className="mt-6 rounded-2xl border border-border/60 bg-white p-5 shadow-soft">
                <div className="text-sm text-muted-foreground">Your result</div>
                <div className="mt-1 text-3xl font-bold">{score}/15</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  This demo is now locked on this device.
                </p>
              </div>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                onClick={() => {
                  setAnswers({});
                  setSkipped({});
                  setIndex(0);
                  setSecondsLeft(DURATION_SECONDS);
                  setSubmitted(false);
                  setStarted(true);
                }}
              >
                Start Test
              </Button>
              <Button asChild variant="secondary">
                <Link href="/tests">Back</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Demo Test</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Question {index + 1} of {questions.length}
            </p>
          </div>
          <div className="rounded-xl border border-border/60 bg-white px-4 py-2 shadow-soft">
            <div className="text-xs font-medium text-muted-foreground">Time left</div>
            <div className={cn("text-lg font-bold", secondsLeft < 60 ? "text-destructive" : "text-foreground")}>
              {formatTime(secondsLeft)}
            </div>
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="text-sm font-semibold text-foreground">{current.prompt}</div>
            <div className="mt-4 grid gap-2">
              {current.options.map((opt, optIdx) => {
                const selected = currentAnswer === optIdx;
                return (
                  <button
                    key={opt}
                    onClick={() => handleSelect(optIdx)}
                    className={cn(
                      "w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                      selected
                        ? "border-primary/40 bg-primary/10 text-foreground"
                        : "border-border/60 bg-white hover:bg-secondary"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="secondary" onClick={handleSkip}>
                Skip
              </Button>
              <Button variant="outline" onClick={handleNext} disabled={index >= questions.length - 1}>
                Next
              </Button>
              <Button
                className="ml-auto"
                variant={index === questions.length - 1 ? "accent" : "default"}
                onClick={() => {
                  if (index < questions.length - 1) handleNext();
                  else handleSubmit();
                }}
              >
                {index < questions.length - 1 ? "Continue" : "Submit Test"}
              </Button>
            </div>

            <div className="mt-4 text-xs text-muted-foreground">
              Skipped: {Object.values(skipped).filter(Boolean).length} • Answered:{" "}
              {Object.values(answers).filter((v) => typeof v === "number").length}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

