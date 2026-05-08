import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, RefreshCw, ArrowRight, Trophy } from "lucide-react";
import { QuizQuestion, sampleQuestions } from "@/data/quizzes";
import { cn } from "@/lib/utils";

interface Props {
  topicId: string;
  title: string;
}

export default function QuizRunner({ topicId, title }: Props) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => sampleQuestions(topicId, 5));
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState<(boolean | null)[]>(Array(5).fill(null));
  const [done, setDone] = useState(false);

  const score = answered.filter((a) => a).length;

  function handleResult(ok: boolean) {
    const next = [...answered];
    next[current] = ok;
    setAnswered(next);
  }

  function goNext() {
    if (current < questions.length - 1) setCurrent((c) => c + 1);
    else setDone(true);
  }

  function reset() {
    setQuestions(sampleQuestions(topicId, 5));
    setAnswered(Array(5).fill(null));
    setCurrent(0);
    setDone(false);
  }

  if (done) {
    return (
      <div className="card-surface text-center py-10">
        <Trophy size={42} style={{ color: "hsl(var(--primary))" }} className="mx-auto" />
        <h3 className="font-display text-2xl mt-2">You scored {score}/{questions.length}</h3>
        <p className="text-muted-foreground mt-1">
          {score >= 4 ? "Fantastic — you know your stuff." : score >= 2 ? "Not bad! Review and try again." : "Let's loop back and try more."}
        </p>
        <button onClick={reset} className="btn-primary mt-5"><RefreshCw size={16}/> Play another round</button>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="card-surface">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">{title}</div>
          <h3 className="font-display text-xl mt-0.5">Question {current + 1} of {questions.length}</h3>
        </div>
        <div className="flex gap-1.5">
          {answered.map((a, i) => (
            <div key={i} className={cn(
              "h-2 w-7 rounded-full transition-colors",
              i === current ? "bg-primary" : a === true ? "bg-[hsl(var(--success))]" : a === false ? "bg-destructive" : "bg-muted"
            )}/>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current + topicId}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
        >
          {q.type === "mc" && (
            <MCQuestion q={q} onResult={handleResult} onNext={goNext} answered={answered[current] !== null} />
          )}
          {q.type === "match" && (
            <MatchQuestion q={q} onResult={handleResult} onNext={goNext} answered={answered[current] !== null} />
          )}
          {q.type === "order" && (
            <OrderQuestion q={q} onResult={handleResult} onNext={goNext} answered={answered[current] !== null} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- Multiple Choice ---------- */

function MCQuestion({ q, onResult, onNext, answered }: {
  q: Extract<QuizQuestion, { type: "mc" }>; onResult: (ok: boolean) => void; onNext: () => void; answered: boolean;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  function choose(i: number) {
    if (picked !== null) return;
    setPicked(i);
    onResult(i === q.answer);
  }
  return (
    <div>
      <p className="text-lg font-medium">{q.q}</p>
      <div className="mt-4 grid gap-2.5">
        {q.choices.map((c, i) => {
          const state = picked === null ? "" : i === q.answer ? "correct" : i === picked ? "wrong" : "";
          return (
            <button key={i} className={cn("quiz-option", state)} onClick={() => choose(i)} disabled={picked !== null}>
              <span className="font-mono text-xs mr-2 opacity-60">{String.fromCharCode(65 + i)}</span>
              {c}
              {state === "correct" && <Check className="float-right" size={18}/>}
              {state === "wrong" && <X className="float-right" size={18}/>}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <Feedback ok={picked === q.answer} explain={q.explain} onNext={onNext} answered={answered} />
      )}
    </div>
  );
}

/* ---------- Match (drag right pills onto left slots) ---------- */

function MatchQuestion({ q, onResult, onNext, answered }: {
  q: Extract<QuizQuestion, { type: "match" }>; onResult: (ok: boolean) => void; onNext: () => void; answered: boolean;
}) {
  const initialRights = useMemo(() => {
    const arr = q.pairs.map((p) => p.right);
    // simple shuffle
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [q]);

  const [pool, setPool] = useState<string[]>(initialRights);
  const [slots, setSlots] = useState<(string | null)[]>(Array(q.pairs.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [overIdx, setOverIdx] = useState<number | null>(null);

  function onDragStart(e: React.DragEvent, value: string) {
    e.dataTransfer.setData("text/plain", value);
  }
  function onDrop(e: React.DragEvent, idx: number) {
    e.preventDefault();
    setOverIdx(null);
    const value = e.dataTransfer.getData("text/plain");
    if (!value) return;
    // remove from current location
    const newPool = pool.filter((p) => p !== value);
    const newSlots = slots.map((s) => (s === value ? null : s));
    // replace existing slot value back to pool
    if (newSlots[idx]) newPool.push(newSlots[idx] as string);
    newSlots[idx] = value;
    setPool(newPool);
    setSlots(newSlots);
  }

  function onDropPool(e: React.DragEvent) {
    e.preventDefault();
    const value = e.dataTransfer.getData("text/plain");
    if (!value) return;
    if (pool.includes(value)) return;
    const newSlots = slots.map((s) => (s === value ? null : s));
    setSlots(newSlots);
    setPool([...pool, value]);
  }

  function submit() {
    const allOk = q.pairs.every((p, i) => slots[i] === p.right);
    setSubmitted(true);
    onResult(allOk);
  }

  const allFilled = slots.every(Boolean);

  return (
    <div>
      <p className="text-lg font-medium">{q.q}</p>

      <div className="mt-4 grid md:grid-cols-2 gap-3">
        {q.pairs.map((p, i) => {
          const val = slots[i];
          const correct = submitted && val === p.right;
          const wrong = submitted && val !== p.right;
          return (
            <div key={i} className="flex items-center gap-3">
              <div className="min-w-[120px] font-medium">{p.left}</div>
              <div
                className={cn("drop-zone flex-1", overIdx === i && "over", correct && "!border-[hsl(var(--success))]", wrong && "!border-destructive")}
                onDragOver={(e) => { e.preventDefault(); setOverIdx(i); }}
                onDragLeave={() => setOverIdx(null)}
                onDrop={(e) => onDrop(e, i)}
              >
                {val ? (
                  <span draggable={!submitted} onDragStart={(e) => onDragStart(e, val)} className="drag-pill">{val}</span>
                ) : (
                  <span className="text-sm text-muted-foreground">drop answer here</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="mt-5 p-3 rounded-xl border border-dashed border-border flex flex-wrap gap-2 min-h-[52px]"
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDropPool}
      >
        {pool.length === 0 && <span className="text-sm text-muted-foreground">All answers placed.</span>}
        {pool.map((val) => (
          <span key={val} draggable={!submitted} onDragStart={(e) => onDragStart(e, val)} className="drag-pill">{val}</span>
        ))}
      </div>

      {!submitted ? (
        <button className="btn-primary mt-5" onClick={submit} disabled={!allFilled}>
          Check answer
        </button>
      ) : (
        <Feedback ok={q.pairs.every((p, i) => slots[i] === p.right)} explain={q.explain} onNext={onNext} answered={answered} />
      )}
    </div>
  );
}

/* ---------- Ordering ---------- */

function OrderQuestion({ q, onResult, onNext, answered }: {
  q: Extract<QuizQuestion, { type: "order" }>; onResult: (ok: boolean) => void; onNext: () => void; answered: boolean;
}) {
  const shuffled = useMemo(() => {
    const arr = [...q.items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [q]);

  const [items, setItems] = useState<string[]>(shuffled);
  const [submitted, setSubmitted] = useState(false);

  function move(idx: number, dir: -1 | 1) {
    const next = [...items];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setItems(next);
  }

  function submit() {
    const ok = items.every((v, i) => v === q.items[i]);
    setSubmitted(true);
    onResult(ok);
  }

  const correct = submitted && items.every((v, i) => v === q.items[i]);

  return (
    <div>
      <p className="text-lg font-medium">{q.q}</p>
      <ol className="mt-4 space-y-2">
        {items.map((it, i) => {
          const isCorrectSlot = submitted && it === q.items[i];
          return (
            <li key={it} className={cn(
              "quiz-option flex items-center gap-3",
              submitted && isCorrectSlot && "correct",
              submitted && !isCorrectSlot && "wrong"
            )}>
              <span className="font-mono text-xs opacity-60 w-5">{i + 1}</span>
              <span className="flex-1">{it}</span>
              {!submitted && (
                <span className="flex gap-1">
                  <button className="btn-ghost !py-1 !px-2" onClick={() => move(i, -1)} aria-label="Up">↑</button>
                  <button className="btn-ghost !py-1 !px-2" onClick={() => move(i, 1)} aria-label="Down">↓</button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {!submitted ? (
        <button className="btn-primary mt-5" onClick={submit}>Check order</button>
      ) : (
        <Feedback ok={correct} explain={q.explain} onNext={onNext} answered={answered} />
      )}
    </div>
  );
}

/* ---------- Feedback ---------- */

function Feedback({ ok, explain, onNext, answered }: { ok: boolean; explain: string; onNext: () => void; answered: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      className={cn("mt-5 rounded-xl p-4 border",
        ok ? "border-[hsl(var(--success))] bg-[hsl(var(--success)/0.08)]" : "border-destructive bg-destructive/10"
      )}
    >
      <div className="flex items-center gap-2 font-semibold">
        {ok ? <Check size={18} className="text-[hsl(var(--success))]" /> : <X size={18} className="text-destructive"/>}
        {ok ? "Correct!" : "Not quite."}
      </div>
      <p className="mt-1.5 text-sm text-muted-foreground">{explain}</p>
      {answered && (
        <button className="btn-primary mt-4" onClick={onNext}>
          Next <ArrowRight size={16}/>
        </button>
      )}
    </motion.div>
  );
}
