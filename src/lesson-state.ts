export const stages = [
  'Observe the situation', 'Prioritize and decide', 'Explore consequences',
  'Adapt to new information', 'Apply your learning',
] as const;

export const slides = [
  { id: 'orientation', stage: 0, fields: [] },
  { id: 'scenario', stage: 0, fields: [] },
  { id: 'facts', stage: 0, fields: ['holding', 'took', 'crying', 'selfish', 'said'] },
  { id: 'priority', stage: 1, fields: ['choice'] },
  { id: 'decision', stage: 1, fields: ['choice', 'reason'] },
  { id: 'outcome', stage: 2, fields: [] },
  { id: 'feedback', stage: 2, fields: ['consideration'] },
  { id: 'context', stage: 3, fields: [] },
  { id: 'reinterpret', stage: 3, fields: ['choice', 'evidence', 'explanation'] },
  { id: 'adapt', stage: 3, fields: ['choice'] },
  { id: 'transfer', stage: 4, fields: ['fact', 'priority', 'unknown', 'response', 'change'] },
  { id: 'rubric', stage: 4, fields: ['observation', 'safety', 'context', 'adaptability', 'explanation'] },
] as const;

export type SlideId = typeof slides[number]['id'];
export type Screen = 'landing' | 'complete' | SlideId;
export type Answers = Record<string, string>;
export type LessonState = Partial<Record<SlideId, Answers>>;
export const required = slides.map(slide => slide.id);

export function freshLesson(): LessonState {
  return {};
}

function completedCount(state: LessonState) {
  const pending = required.findIndex(id => !state[id]);
  return pending === -1 ? required.length : pending;
}

export function firstPending(state: LessonState): Screen {
  return required[completedCount(state)] ?? 'complete';
}

export function canOpen(screen: Screen, state: LessonState) {
  if (screen === 'landing') return true;
  const index = screen === 'complete' ? required.length : required.indexOf(screen);
  return index >= 0 && index <= completedCount(state);
}

export function screenFromHash(hash: string, state: LessonState): Screen {
  const screen = (hash.slice(1) || 'landing') as Screen;
  return canOpen(screen, state) ? screen : firstPending(state);
}

export function finish(state: LessonState, id: SlideId, answers: Answers): LessonState | null {
  if (!canOpen(id, state)) return null;
  const slide = slides.find(item => item.id === id)!;
  const clean: Answers = {};
  for (const field of slide.fields) {
    const value = answers[field]?.trim();
    if (!value) return null;
    clean[field] = value;
  }
  if (id === 'decision' && answers.note?.trim()) clean.note = answers.note.trim();
  const existing = state[id];
  if (existing && Object.keys(existing).length === Object.keys(clean).length
    && Object.entries(clean).every(([field, value]) => existing[field] === value)) return state;

  // Changes require another review of every subsequent slide, including branch feedback.
  const earlier = required.slice(0, required.indexOf(id));
  return {
    ...Object.fromEntries(earlier.map(key => [key, state[key]])),
    [id]: clean,
  };
}

export function progress(state: LessonState) {
  return Math.floor(completedCount(state) * 100 / required.length);
}
