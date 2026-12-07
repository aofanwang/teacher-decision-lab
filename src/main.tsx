import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import LessonActivity, { DecisionReview, reviewSlides, transferReview } from './lesson-activity';
import { lesson } from './lesson-content';
import { canOpen, finish, firstPending, freshLesson, progress, required, screenFromHash, slides, stages,
  type Answers, type LessonState, type Screen, type SlideId } from './lesson-state';
import './style.css';

const portfolio = 'https://aofanwang.github.io/projects/teacher-decision-lab';
const lessons = [lesson];
const formId = 'lesson-slide';

function Course() {
  const [state, setState] = useState(freshLesson);
  const [screen, setScreen] = useState(() => screenFromHash(location.hash, state));
  const [drafts, setDrafts] = useState<LessonState>({});
  const [reviewed, setReviewed] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const main = useRef<HTMLElement>(null);
  const moveFocus = useRef(screen !== 'landing');

  useEffect(() => {
    const restore = () => {
      const next = screenFromHash(location.hash, state);
      if (next !== screen) {
        moveFocus.current = true;
        setReviewed(false);
        setScreen(next);
      }
    };
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, [screen, state]);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    window.scrollTo(0, 0);
    if (main.current) main.current.scrollTop = 0;
    main.current?.focus({ preventScroll: true });
  }, [screen]);

  function go(next: Screen, updated: LessonState = state) {
    if (!canOpen(next, updated)) return;
    setState(updated);
    if (next === screen) return;
    history.pushState(null, '', next === 'landing' ? location.pathname + location.search : '#' + next);
    moveFocus.current = true;
    setReviewed(false);
    setScreen(next);
  }

  const slideIndex = slides.findIndex(slide => slide.id === screen);
  const slide = slides[slideIndex];
  const complete = screen === 'complete';
  const completion = progress(state);

  if (screen === 'landing') return <div className="course-index">
    <header><span>Teacher Decision Lab</span><a href={portfolio}>Back to portfolio</a></header>
    <main ref={main} tabIndex={-1} aria-labelledby="course-title">
      <h1 id="course-title">Teacher Decision Lab</h1>
      <p>Scenario-based professional learning for novice early childhood educators.</p>
      <h2>Available lessons</h2>
      <ul className="lessons">
        {lessons.map(item => <li key={item.number}>
          <p className="secondary">Lesson {item.number}</p>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <button type="button" className="primary" onClick={() => go(firstPending(state))}>
            {completion === 100 ? 'View completion' : completion ? 'Resume lesson' : 'Start lesson'}
          </button>
          {completion === 100 && <button type="button" className="quiet" onClick={() => {
            if (!window.confirm('Start over and clear your responses in this tab?')) return;
            setDrafts({});
            setCopyStatus('');
            go('orientation', freshLesson());
          }}>Restart lesson</button>}
        </li>)}
      </ul>
    </main>
  </div>;

  function update(id: SlideId, key: string, value: string) {
    setDrafts(current => ({ ...current, [id]: { ...state[id], ...current[id], [key]: value } }));
  }

  function advance(answers: Answers) {
    const updated = finish(state, slide.id, answers);
    if (!updated) return;
    if (slide.id === 'decision' && state.decision?.choice !== answers.choice) {
      setDrafts(current => ({ ...current, feedback: undefined }));
    }
    if (slide.id === 'transfer' && updated !== state) {
      setDrafts(current => ({ ...current, rubric: undefined }));
    }
    go(required[slideIndex + 1] ?? 'complete', updated);
  }

  const nextLabel = complete ? 'Return to Lab'
    : slide.id === 'orientation' ? 'Begin Scenario'
    : slide.id === 'scenario' ? 'Examine the Situation'
    : slide.id === 'rubric' ? 'Complete Lesson'
    : !reviewed && reviewSlides.includes(slide.id) ? (slide.id === 'facts' ? 'Check classifications' : 'See feedback')
    : 'Continue';

  async function copyTransfer() {
    const text = transferReview(state.transfer).map(([label, value]) => label + '\n' + value).join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('Cleanup response copied.');
    } catch {
      setCopyStatus('Clipboard unavailable. You can select and copy the response text.');
    }
  }

  return <div className="player">
    <header className="player-header">
      <span>{lesson.title}</span>
      <button type="button" className="quiet" onClick={() => go('landing')}>Course overview</button>
    </header>
    <div className="frame">
      <div className="slide-meta">
        <span>{slide ? `Stage ${slide.stage + 1} of ${stages.length} · ${stages[slide.stage]}` : 'Apply your learning'}</span>
        <div className="progress">
          <progress max={100} value={completion} aria-label="Required activities completed" />
          <span>{completion}%</span>
        </div>
      </div>
      <main className="canvas" ref={main} tabIndex={-1} aria-label="Lesson slide">
        {complete ? <>
          <h1>Teaching Requires Judgment, Not Just Answers</h1>
          <p>You completed the lesson activities. No one script fits every child.</p>
          <dl className="process">
            <div><dt>Observe</dt><dd>What do I know?</dd></div>
            <div><dt>Prioritize</dt><dd>What matters now?</dd></div>
            <div><dt>Decide</dt><dd>Why this response?</dd></div>
            <div><dt>Adapt</dt><dd>What changes?</dd></div>
            <div><dt>Reflect</dt><dd>What transfers?</dd></div>
          </dl>
          <p className="secondary">Completion records the activities you reviewed. The self-check is for reflection on your reasoning.</p>
          <details>
            <summary>Review My Decisions</summary>
            <DecisionReview state={state} />
            <h2>Your cleanup response</h2>
            <dl className="review-list compact">
              {transferReview(state.transfer).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </details>
          <button className="copy-button" type="button" onClick={() => void copyTransfer()}>Copy cleanup response</button>
          <p className="secondary" role="status">{copyStatus}</p>
        </> : <LessonActivity key={slide.id} id={slide.id} state={state} formId={formId} reviewed={reviewed}
          setReviewed={setReviewed} fields={{ answers: drafts[slide.id] ?? state[slide.id] ?? {}, update: (key, value) => update(slide.id, key, value) }}
          onFinish={advance} copyTransfer={() => void copyTransfer()} copyStatus={copyStatus} />}
      </main>
      <footer className="controls">
        <button type="button" onClick={() => go(complete ? 'rubric' : required[slideIndex - 1] ?? 'landing')}>Previous</button>
        {complete
          ? <button type="button" className="primary" onClick={() => go('landing')}>{nextLabel}</button>
          : <button type="submit" className="primary" form={formId}>{nextLabel}</button>}
      </footer>
    </div>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Course />);
