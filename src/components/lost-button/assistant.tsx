import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpenCheck, Check, CircleHelp, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppShell, PageHeader, SectionHeading } from "./app-shell";
import { explanationSamples, quizQuestions, type ExplanationStyle, topics } from "@/lib/lost-button-data";

const styles: ExplanationStyle[] = ["Beginner", "Analogy-based", "Exam-oriented"];

export function AssistantPage() {
  const [style, setStyle] = useState<ExplanationStyle>("Beginner");
  const [quizActive, setQuizActive] = useState(false);
  const [quizDone, setQuizDone] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const sample = explanationSamples[style];
  const currentQuestion = quizQuestions[questionIndex];
  const topic = topics[0];

  function startQuiz() {
    setQuizActive(true);
    setQuizDone(false);
    setQuestionIndex(0);
    setAnswer(null);
    setScore(0);
  }

  function chooseAnswer(optionIndex: number) {
    if (answer !== null || !currentQuestion) return;
    setAnswer(optionIndex);
    if (optionIndex === currentQuestion.answer) setScore((value) => value + 1);
  }

  function nextQuestion() {
    if (questionIndex >= quizQuestions.length - 1) {
      setQuizDone(true);
      return;
    }
    setQuestionIndex((value) => value + 1);
    setAnswer(null);
  }

  return (
    <AppShell>
      <PageHeader eyebrow="Learning assistant · Sample lesson" title="Let’s make it click." description="Same idea, a different angle. Choose the explanation style that feels right for you." >
        <Button asChild variant="outline" className="h-9 rounded-md"><Link to="/student"><ArrowLeft className="size-4" /> Back to student space</Link></Button>
      </PageHeader>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)]">
        <section className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border/80 bg-card/80 p-4 sm:px-5">
            <div className="flex min-w-0 items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary/15 text-lavender"><BookOpenCheck className="size-5" /></span><div className="min-w-0"><p className="text-[9px] font-bold uppercase tracking-[0.14em] text-lavender">Operating Systems 101</p><h2 className="mt-1 truncate text-sm font-semibold">{topic?.name ?? "Process Scheduling"}</h2></div></div>
            <span className="rounded-full border border-lavender/20 bg-lavender/8 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-lavender">Example response</span>
          </div>

          <section aria-labelledby="style-heading" className="mb-5">
            <SectionHeading title="Choose your explanation style" note="Switch styles any time — the idea stays the same." />
            <div id="style-heading" className="grid grid-cols-3 gap-1 rounded-lg border border-border/70 bg-secondary/60 p-1">
              {styles.map((item) => <Button key={item} variant="ghost" onClick={() => setStyle(item)} aria-pressed={style === item} className={`h-10 min-w-0 rounded-md px-2 text-[11px] sm:px-3 sm:text-xs ${style === item ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "text-muted-foreground"}`}>{item}</Button>)}
            </div>
          </section>

          <article className="rounded-lg border border-border/80 bg-card/80 p-5 sm:p-7">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-lime"><Sparkles className="size-3.5" /> {style} explanation</div>
            <h2 className="mt-3 text-xl font-semibold">What is process scheduling?</h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-foreground/85">
              {sample.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="mt-6 rounded-md border border-lime/20 bg-lime/5 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-lime"><Lightbulb className="size-4" /> Real-world example</div>
              <p className="mt-2 text-xs leading-6 text-foreground/80">{sample.example}</p>
            </div>
            <div className="mt-6 border-t border-border/70 pt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Words worth knowing</p>
              <div className="mt-3 flex flex-wrap gap-2">{sample.terms.map((term) => <span key={term} className="rounded-md border border-border/70 bg-secondary/45 px-2.5 py-1.5 text-[10px] font-medium text-foreground/80">{term}</span>)}</div>
            </div>
          </article>
          <p className="mt-3 text-[10px] leading-5 text-muted-foreground">These examples are written for the demo. No live AI model is connected.</p>
        </section>

        <aside className="min-w-0">
          <section className="rounded-lg border border-border/80 bg-secondary/30 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3"><div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-lavender">Knowledge check</p><h2 className="mt-1 text-lg font-semibold">Ready to try one?</h2></div><span className="grid size-9 place-items-center rounded-md bg-primary/15 text-lavender"><CircleHelp className="size-[18px]" /></span></div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">Three quick questions to check the main ideas.</p>
            {!quizActive && <Button onClick={startQuiz} className="mt-5 h-10 w-full rounded-md"><Sparkles className="size-4" /> Generate quiz</Button>}
            {quizActive && !quizDone && currentQuestion && <div className="mt-5 border-t border-border/70 pt-4">
              <div className="flex items-center justify-between gap-3"><span className="text-[10px] font-semibold text-lime">Question {questionIndex + 1} of {quizQuestions.length}</span><span className="text-[10px] text-muted-foreground">{score} correct</span></div>
              <p className="mt-3 text-sm font-semibold leading-6">{currentQuestion.prompt}</p>
              <div className="mt-4 grid gap-2">{currentQuestion.options.map((option, index) => {
                const isSelected = answer === index;
                const isCorrect = answer !== null && index === currentQuestion.answer;
                return <Button key={option} variant="outline" onClick={() => chooseAnswer(index)} disabled={answer !== null} className={`h-auto min-h-10 justify-start whitespace-normal rounded-md px-3 py-2.5 text-left text-xs leading-5 ${isCorrect ? "border-lime/50 bg-lime/8 text-foreground" : isSelected ? "border-coral/40 bg-coral/8 text-foreground" : "border-border/70"}`}>{option}{isCorrect && <Check className="ml-auto size-4 shrink-0 text-lime" />}</Button>;
              })}</div>
              {answer !== null && <div role="status" className={`mt-3 rounded-md border p-3 text-[11px] leading-5 ${answer === currentQuestion.answer ? "border-lime/20 bg-lime/5 text-lime" : "border-coral/20 bg-coral/5 text-coral"}`}>{answer === currentQuestion.answer ? "That’s right — the scheduler chooses which ready process uses the CPU next." : "Not quite. The scheduler decides which ready process gets the CPU next."}</div>}
              {answer !== null && <Button onClick={nextQuestion} className="mt-4 h-10 w-full rounded-md">{questionIndex === quizQuestions.length - 1 ? "See my results" : "Next question"} <ArrowRight className="size-4" /></Button>}
            </div>}
            {quizDone && <div className="mt-5 border-t border-border/70 pt-5 text-center"><div className="mx-auto grid size-14 place-items-center rounded-full bg-lime/10 text-lime"><Check className="size-6" /></div><p className="mt-3 text-lg font-semibold">{score} of {quizQuestions.length} correct</p><p className="mt-1 text-xs leading-5 text-muted-foreground">A little more practice makes the idea stick.</p><Button variant="outline" onClick={startQuiz} className="mt-4 h-9 rounded-md"><RotateCcw className="size-3.5" /> Try again</Button></div>}
          </section>
          <div className="mt-5 rounded-lg border border-primary/20 bg-primary/8 p-5">
            <h3 className="text-xs font-semibold">Want to revisit this later?</h3>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Your lost moments stay in your student space.</p>
            <Button asChild variant="secondary" className="mt-4 h-9 rounded-md"><Link to="/student">Back to my lost moments <ArrowRight className="size-4" /></Link></Button>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}