import test from 'node:test';
import assert from 'node:assert/strict';
import { canOpen, finish, firstPending, freshLesson, progress, screenFromHash, slides } from '../src/lesson-state.ts';

function answersFor(slide, branch) {
  return Object.fromEntries(slide.fields.map(field => [field, field === 'choice' ? branch : 'A contextual response']));
}

for (const branch of ['A', 'B', 'C']) {
  test(`branch ${branch} follows the required sequence through transfer`, () => {
    let state = freshLesson();
    assert.equal(progress(state), 0);
    assert.equal(screenFromHash('#complete', state), 'orientation');
    for (const [index, slide] of slides.entries()) {
      assert.equal(firstPending(state), slide.id);
      assert.equal(canOpen(slide.id, state), true);
      assert.equal(canOpen('complete', state), false);
      if (slides[index + 1]) {
        assert.equal(finish(state, slides[index + 1].id, answersFor(slides[index + 1], branch)), null);
      }
      state = finish(state, slide.id, answersFor(slide, branch));
    }
    assert.equal(state.decision.choice, branch);
    assert.equal(state.adapt.choice, branch);
    assert.equal(progress(state), 100);
    assert.equal(firstPending(state), 'complete');
    assert.equal(canOpen('complete', state), true);
  });
}

test('a required rationale cannot be empty or whitespace', () => {
  const state = { orientation: {}, scenario: {}, facts: {}, priority: {} };
  assert.equal(finish(state, 'decision', { choice: 'B' }), null);
  assert.equal(finish(state, 'decision', { choice: 'B', reason: '  ' }), null);
  assert.equal(finish(state, 'decision', { choice: 'B', reason: '  Emma pulls harder.  ' }).decision.reason, 'Emma pulls harder.');
});

test('revisiting preserves progress and editing reopens subsequent work', () => {
  let state = freshLesson();
  for (const slide of slides) state = finish(state, slide.id, answersFor(slide, 'A'));
  assert.equal(finish(state, 'decision', state.decision), state);
  const changed = finish(state, 'decision', { ...state.decision, choice: 'B' });
  assert.equal(changed.facts, state.facts);
  assert.equal(changed.adapt, undefined);
  assert.equal(screenFromHash('#complete', changed), 'outcome');
  assert.equal(screenFromHash('#unknown', changed), 'outcome');
});
