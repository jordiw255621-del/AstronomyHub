import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowLeft, Clock, BookOpen, Sparkles, Award } from "lucide-react";
import * as L from "lucide-react";
import { guideCategories, GuideCategory, GuideTopic, Guide } from "@/data/guideCategories";
import { learnTopics } from "@/data/learnTopics";
import QuizRunner from "@/components/QuizRunner";
import { cn } from "@/lib/utils";

type Step = "category" | "topic" | "guide";

function getIcon(name: string): React.ComponentType<{ size?: number }> {
  const icon = (L as unknown as Record<string, unknown>)[name];
  return (icon as React.ComponentType<{ size?: number }>) || BookOpen;
}

export default function LearnQuiz() {
  const [step, setStep] = useState<Step>("category");
  const [category, setCategory] = useState<GuideCategory | null>(null);
  const [topic, setTopic] = useState<GuideTopic | null>(null);
  const [guide, setGuide] = useState<Guide | null>(null);

  function openCategory(c: GuideCategory) { setCategory(c); setStep("topic"); }
  function openTopic(t: GuideTopic) { setTopic(t); setStep("guide"); setGuide(null); }

  function back() {
    if (guide) { setGuide(null); return; }
    if (step === "guide") { setStep("topic"); setTopic(null); return; }
    if (step === "topic") { setStep("category"); setCategory(null); return; }
  }

  return (
    <section className="container py-10 md:py-14">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <span className="pill"><BookOpen size={12} /> Guides + quizzes</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">Learn the sky, one block at a time.</h1>
        <p className="text-muted-foreground max-w-2xl mt-3">
          Pick a category, narrow to a topic, then dive into a guide. When you're ready, test yourself with a quiz drawn from our 230+ question bank.
        </p>
      </motion.div>

      {step !== "category" && (
        <div className="mt-6 flex items-center gap-1.5 text-sm flex-wrap">
          <button onClick={() => { setStep("category"); setCategory(null); setTopic(null); setGuide(null); }}
            className="text-muted-foreground hover:text-foreground">Categories</button>
          {category && (<>
            <ChevronRight size={14} className="text-muted-foreground" />
            <button onClick={() => { setStep("topic"); setTopic(null); setGuide(null); }}
              className="text-muted-foreground hover:text-foreground">{category.title}</button>
          </>)}
          {topic && (<>
            <ChevronRight size={14} className="text-muted-foreground" />
            <button onClick={() => setGuide(null)} className={guide ? "text-muted-foreground hover:text-foreground" : "font-semibold"}>{topic.title}</button>
          </>)}
          {guide && (<>
            <ChevronRight size={14} className="text-muted-foreground" />
            <span className="font-semibold truncate">{guide.title}</span>
          </>)}
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === "category" && (
          <motion.div key="cats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {guideCategories.map(c => {
              const Icon = getIcon(c.icon);
              const totalGuides = c.topics.reduce((acc, t) => acc + t.guides.length, 0);
              return (
                <motion.button key={c.id} whileHover={{ y: -4 }} onClick={() => openCategory(c)}
                  className="card-surface text-left group"
                  style={{ borderTop: `3px solid hsl(${c.color})` }}>
                  <div className="p-3 rounded-xl inline-flex"
                    style={{ background: `hsl(${c.color}/0.18)`, color: `hsl(${c.color})` }}>
                    <Icon size={24} />
                  </div>
                  <h3 className="font-display text-xl mt-3">{c.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{c.description}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{c.topics.length} topics · {totalGuides} guides</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        )}

        {step === "topic" && category && (
          <motion.div key="topics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8">
            <button onClick={back} className="btn-ghost !py-1.5 !px-3 text-sm mb-4">
              <ArrowLeft size={14} /> Back to categories
            </button>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.topics.map(t => {
                const Icon = getIcon(t.icon);
                return (
                  <motion.button key={t.id} whileHover={{ y: -4 }} onClick={() => openTopic(t)}
                    className="card-surface text-left group">
                    <div className="p-2.5 rounded-lg inline-flex"
                      style={{ background: "hsl(var(--primary)/0.12)", color: "hsl(var(--icon))" }}>
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display text-lg mt-3">{t.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{t.description}</p>
                    <div className="mt-3 text-xs text-muted-foreground flex items-center gap-1.5">
                      <Sparkles size={12} /> {t.guides.length} {t.guides.length === 1 ? "guide" : "guides"}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {step === "guide" && topic && !guide && (
          <motion.div key="guides" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8">
            <button onClick={back} className="btn-ghost !py-1.5 !px-3 text-sm mb-4">
              <ArrowLeft size={14} /> Back to {category?.title}
            </button>
            <h2 className="font-display text-2xl mb-3">{topic.title}</h2>
            <div className="grid gap-3">
              {topic.guides.map(g => (
                <motion.button key={g.id} whileHover={{ x: 2 }} onClick={() => setGuide(g)}
                  className="card-surface text-left !p-4 flex items-start gap-4">
                  <div className="p-2.5 rounded-lg shrink-0"
                    style={{ background: "hsl(var(--primary)/0.12)", color: "hsl(var(--icon))" }}>
                    <BookOpen size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display text-lg">{g.title}</h3>
                      <span className="pill text-[10px] uppercase">{g.level}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{g.summary}</p>
                    <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
                      <Clock size={11} /> {g.duration}
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-muted-foreground shrink-0 mt-1" />
                </motion.button>
              ))}
            </div>
            <div className="mt-10 pt-8 border-t border-border">
              <div className="flex items-center gap-2">
                <Award size={18} style={{ color: "hsl(var(--primary))" }} />
                <h2 className="font-display text-xl">Test your knowledge</h2>
              </div>
              <p className="text-sm text-muted-foreground mt-1 mb-4">
                Quick 5-question quiz drawn from our 230+ question learning bank.
              </p>
              <QuizTopicChooser />
            </div>
          </motion.div>
        )}

        {step === "guide" && guide && (
          <motion.div key={guide.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8">
            <button onClick={back} className="btn-ghost !py-1.5 !px-3 text-sm mb-4">
              <ArrowLeft size={14} /> Back to topic
            </button>
            <div className="card-surface max-w-3xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="pill text-[10px] uppercase">{guide.level}</span>
                <span className="pill text-[10px] uppercase"><Clock size={10} /> {guide.duration}</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl mt-4">{guide.title}</h1>
              <p className="text-muted-foreground mt-2 text-[15px]">{guide.summary}</p>
              <div className="mt-6 space-y-5">
                {guide.content.map((s, i) => (
                  <div key={i}>
                    <h3 className="font-display text-lg">{s.heading}</h3>
                    <p className="text-[15px] leading-relaxed text-muted-foreground mt-1">{s.body}</p>
                  </div>
                ))}
              </div>
              {guide.tips && guide.tips.length > 0 && (
                <div className="mt-6 rounded-xl p-4 bg-[hsl(var(--primary)/0.1)] border border-[hsl(var(--primary)/0.3)]">
                  <div className="text-xs uppercase tracking-widest font-semibold" style={{ color: "hsl(var(--primary))" }}>
                    Pro tip
                  </div>
                  {guide.tips.map((t, i) => <p key={i} className="text-sm mt-1">{t}</p>)}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function QuizTopicChooser() {
  const [tid, setTid] = useState(learnTopics[0].id);
  const t = learnTopics.find(x => x.id === tid)!;
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {learnTopics.map(lt => (
          <button key={lt.id} onClick={() => setTid(lt.id)}
            className={cn("px-3 py-1.5 rounded-lg text-xs font-medium border",
              lt.id === tid
                ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] border-[hsl(var(--primary))]"
                : "bg-muted/40 border-border hover:bg-muted/60"
            )}>
            {lt.title}
          </button>
        ))}
      </div>
      <QuizRunner topicId={t.id} title={`${t.title} quiz`} />
    </div>
  );
}
