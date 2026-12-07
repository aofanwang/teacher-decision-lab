import { useEffect, useRef, type FormEvent, type ReactNode } from 'react';
import {
  adaptations, branches, categories, colleague, evidence, interpretations, priorities, reasons,
  rubric, statements, transfer, updates,
} from './lesson-content';
import { type Answers, type LessonState, type SlideId } from './lesson-state';

type Option = { id: string; label: string; script?: string };
type Fields = { answers: Answers; update: (field: string, value: string) => void };
type InputProps = Fields & { id: string; label: string };
type ChoiceProps = InputProps & { options: readonly Option[] };

function Select({ id, label, options, answers, update }: ChoiceProps) {
  return <label className="field">
    <span>{label}</span>
    <select name={id} required value={answers[id] ?? ''} onChange={event => update(id, event.target.value)}>
      <option value="">Choose an answer</option>
      {options.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
    </select>
  </label>;
}

function Choices({ id, label, options, answers, update }: ChoiceProps) {
  return <fieldset className="choices">
    <legend className="sr-only">{label}</legend>
    {options.map(option => <label key={option.id} className="choice">
      <input type="radio" name={id} required checked={answers[id] === option.id} onChange={() => update(id, option.id)} />
      <span>{option.script ? <><strong>{option.label}</strong><br />“{option.script}”</> : option.label}</span>
    </label>)}
  </fieldset>;
}

function Writing({ id, label, answers, update, optional = false }: InputProps & { optional?: boolean }) {
  return <label className="field">
    <span>{label}</span>
    <textarea name={id} rows={2} maxLength={400} required={!optional} value={answers[id] ?? ''}
      onChange={event => {
        const field = event.currentTarget;
        field.setCustomValidity(!optional && field.value && !field.value.trim() ? 'Enter a brief response.' : '');
        update(id, field.value);
      }} />
  </label>;
}

function BranchFeedback({ branch }: { branch: typeof branches[number] }) {
  return <dl className="feedback-grid">
    <div><dt>What it supports</dt><dd>{branch.supports}</dd></div>
    <div><dt>What it may overlook</dt><dd>{branch.limitation}</dd></div>
    <div><dt>What remains uncertain</dt><dd>{branch.uncertainty}</dd></div>
    <div><dt>What to consider next</dt><dd>{branch.next}</dd></div>
  </dl>;
}

function optionLabel(options: readonly Option[], id: string | undefined) {
  return options.find(option => option.id === id)?.label;
}

export function transferReview(answers: Answers | undefined) {
  return [
    ...transfer.questions.map(question => [question.label, optionLabel(question.options, answers?.[question.id])]),
    ['First response and why', answers?.response],
    ['What might change the response', answers?.change],
  ];
}

export function DecisionReview({ state }: { state: LessonState }) {
  const followUp = adaptations.find(option => option.id === state.adapt?.choice);
  return <dl className="review-list">
    <div><dt>Initial priority</dt><dd>{optionLabel(priorities, state.priority?.choice)}</dd></div>
    <div><dt>First response</dt><dd>{optionLabel(branches, state.decision?.choice)}</dd></div>
    <div><dt>Main reason</dt><dd>{optionLabel(reasons, state.decision?.reason)}</dd></div>
    {state.decision?.note && <div><dt>Optional note</dt><dd>{state.decision.note}</dd></div>}
    <div><dt>Updated understanding</dt><dd>{optionLabel(interpretations, state.reinterpret?.choice)}</dd></div>
    <div><dt>Evidence considered</dt><dd>{optionLabel(evidence, state.reinterpret?.evidence)}</dd></div>
    <div><dt>What changed</dt><dd>{optionLabel(updates, state.reinterpret?.explanation) ?? state.reinterpret?.explanation}</dd></div>
    <div><dt>Follow-up response</dt><dd>{followUp && <><strong>{followUp.label}</strong><br />“{followUp.script}”</>}</dd></div>
  </dl>;
}

export const reviewSlides: readonly SlideId[] = ['facts', 'priority', 'feedback', 'reinterpret', 'adapt', 'transfer'];

type Props = {
  id: SlideId;
  state: LessonState;
  formId: string;
  fields: Fields;
  reviewed: boolean;
  setReviewed: (value: boolean) => void;
  onFinish: (answers: Answers) => void;
  copyTransfer: () => void;
  copyStatus: string;
};

export default function LessonActivity({ id, state, formId, fields, reviewed, setReviewed, onFinish, copyTransfer, copyStatus }: Props) {
  const heading = useRef<HTMLDivElement>(null);
  const { answers, update } = fields;
  const initial = branches.find(branch => branch.id === state.decision?.choice);
  const reason = reasons.find(option => option.id === state.decision?.reason);
  const alternative = branches.find(branch => branch.id === answers.alternative && branch.id !== initial?.id);
  const adaptation = adaptations.find(option => option.id === answers.choice);
  const written = answers.explainMode === 'write';
  const [title, content] = activity();

  useEffect(() => {
    if (reviewed) heading.current?.focus();
  }, [reviewed]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const blank = [...event.currentTarget.querySelectorAll<HTMLTextAreaElement>('textarea[required]')]
      .find(field => !field.value.trim());
    if (blank) {
      blank.setCustomValidity('Enter a brief response.');
      blank.reportValidity();
      return;
    }
    if (reviewSlides.includes(id) && !reviewed) {
      setReviewed(true);
      return;
    }
    onFinish(answers);
  }

  function activity(): [string, ReactNode] {
    switch (id) {
      case 'orientation':
        return ['One Conflict. More Than One Perspective', <>
          <p className="eyebrow">Lesson 01</p>
          <p>Classroom decisions are rarely as simple as choosing the right strategy. Every child and situation is different.</p>
          <p>In this lesson, you’ll observe a conflict, identify what matters first, explain a response, and adapt when you learn more.</p>
        </>];
      case 'scenario':
        return ['A Conflict in the Block Area', <>
          <p className="eyebrow">10:15 a.m. · Free play</p>
          <div className="scenario">
            <div>
              <p>You arrive after the disagreement begins. Oliver (4) and Emma (3) are both holding the same wooden truck.</p>
              <p><strong>Oliver</strong> “I had it first! She took it!”<br /><strong>Emma</strong> “No! I was playing with it!”</p>
              <p>Emma cries and pulls harder. Oliver holds firm. Neither child is injured.</p>
            </div>
            <img className="scene" src={import.meta.env.BASE_URL + 'classroom-conflict.jpg'} width={2137} height={736}
              alt="Oliver and Emma both grip the wooden truck while a teacher watches nearby." />
          </div>
        </>];
      case 'facts':
        return ['What Do You Know for Certain?', <>
          <p>{reviewed ? 'Read the feedback for each statement. You can revise your classifications.' : 'Classify each statement from the truck conflict.'}</p>
          {reviewed ? <>
            <dl className="classification-review">
              {statements.map((item, index) => <div key={item.id}>
                <dt>{index + 1}. {item.label}</dt>
                <dd><strong>{optionLabel(categories, item.category)}.</strong> {answers[item.id] !== item.category && <>You chose {optionLabel(categories, answers[item.id])}. </>}{item.feedback}</dd>
              </div>)}
            </dl>
            <button type="button" onClick={() => setReviewed(false)}>Revise classifications</button>
          </> : <div className="classification">
            {statements.map((item, index) => <Select key={item.id} id={item.id} label={`${index + 1}. ${item.label}`} options={categories} {...fields} />)}
          </div>}
        </>];
      case 'priority':
        return ['What Matters Most Right Now?', <>
          <p>Both children are pulling forcefully and becoming distressed. Choose the primary priority for this moment.</p>
          {reviewed ? <div className="callout">
            <p><strong>{optionLabel(priorities, answers.choice)}</strong></p>
            <p>{priorities.find(option => option.id === answers.choice)?.feedback}</p>
          </div> : <Choices id="choice" label="Immediate priority" options={priorities} {...fields} />}
        </>];
      case 'decision':
        return ['What Would You Do First?', <>
          <div className="activity-grid decision-grid">
            <div><h2>Choose a response</h2><Choices id="choice" label="First response" options={branches} {...fields} /></div>
            <div>
              <h2>Explain your priority</h2>
              <Select id="reason" label="What is your main reason?" options={reasons} {...fields} />
              <Writing id="note" label="Add a brief note (optional)" optional {...fields} />
            </div>
          </div>
        </>];
      case 'outcome':
        return ['One Possible Outcome', <>
          <blockquote>“{initial?.script}”</blockquote>
          <p>{initial?.outcome}</p>
          <p className="secondary">This is one way the moment could unfold. The children may respond differently in another situation.</p>
        </>];
      case 'feedback':
        return ['Understand Your Decision', initial && <>
          <p className="recall"><strong>{initial.label}</strong> · Main reason: {reason?.label}</p>
          <BranchFeedback branch={initial} />
          <p className="takeaway">{initial.takeaway}</p>
          {answers.consideration && reviewed ? <p className="callout">{initial.considerations.find(item => item.id === answers.consideration)?.feedback}</p>
            : <Select id="consideration" label="Which cue should you carry forward?" options={initial.considerations} {...fields} />}
          {reason && reason.id !== initial.id && <p className="secondary">Your reason emphasizes a different priority. Check whether your action addresses it while the pulling continues.</p>}
          <details>
            <summary>Compare another response (optional)</summary>
            <label className="field"><span>Compare with</span>
              <select value={alternative?.id ?? ''} onChange={event => update('alternative', event.target.value)}>
                <option value="">Choose another response</option>
                {branches.filter(branch => branch.id !== initial.id).map(branch => <option key={branch.id} value={branch.id}>{branch.label}</option>)}
              </select>
            </label>
            {alternative && <><p>{alternative.outcome}</p><BranchFeedback branch={alternative} /></>}
          </details>
        </>];
      case 'context':
        return ['There’s More to the Story', <>
          <p className="eyebrow">A colleague’s account</p>
          <blockquote>“{colleague}”</blockquote>
          <p>Emma may have expected to return to her play. Oliver may have understood the truck on the shelf to be available.</p>
          <p className="recall"><strong>Your first response</strong> · {initial?.label}<br /><strong>Your reason</strong> · {reason?.label}</p>
        </>];
      case 'reinterpret':
        return ['What Has Changed?', <>
          <div className="activity-grid context-grid">
            <p className="recall"><strong>Before</strong><br />Both claimed they had it first. You missed the start and saw the pulling intensify.</p>
            <p className="recall"><strong>Now</strong><br />A colleague reports Emma’s earlier use and that Oliver picked up the truck from the shelf while she was away.</p>
          </div>
          {reviewed ? <p className="callout">{interpretations.find(option => option.id === answers.choice)?.feedback}</p> : <>
            <div className="activity-grid">
              <Select id="choice" label="How do you now understand the conflict?" options={interpretations} {...fields} />
              <Select id="evidence" label="Which new evidence matters to you?" options={evidence} {...fields} />
            </div>
            <div className="activity-grid">
              <label className="field"><span>How would you like to explain?</span>
                <select value={answers.explainMode ?? 'select'} onChange={event => {
                  update('explainMode', event.target.value);
                  update('explanation', '');
                }}>
                  <option value="select">Choose an explanation</option>
                  <option value="write">Write a brief explanation</option>
                </select>
              </label>
              {written ? <Writing id="explanation" label="What changed, and how might it affect your next step?" {...fields} />
                : <Select id="explanation" label="How would this affect your next step?" options={updates} {...fields} />}
            </div>
          </>}
        </>];
      case 'adapt':
        return ['What Would You Do Next?', <>
          <p>The physical struggle has stopped and both children are starting to listen. What would you say now?</p>
          {reviewed ? <div className="callout"><p><strong>{adaptation?.label}</strong><br />“{adaptation?.script}”</p><p>{adaptation?.feedback}</p>{adaptation?.context && <p>{adaptation.context}</p>}</div>
            : <Choices id="choice" label="Follow-up response" options={adaptations} {...fields} />}
        </>];
      case 'transfer':
        return ['A Different Situation. The Same Process.', <>
          <p>{transfer.scenario}</p>
          {reviewed ? <div className="callout">
            <p>{answers.fact === 'B' ? 'You identified what you could see and hear: Maya pushed the child’s hand away and shouted.'
              : 'The observable evidence is Maya pushing the child’s hand away and shouting. Either child’s intent remains uncertain.'}</p>
            <p>{answers.priority === 'B' ? 'A calm, safe pause responds to the push and makes room to acknowledge Maya’s distress.'
              : 'Asking about ownership or continuing cleanup can leave the physical contact and distress unaddressed. Pause first and acknowledge what both children are experiencing.'}</p>
            <p>{answers.unknown === 'saved' ? 'If unfinished towers can be saved, offer to help Maya find the designated spot.'
              : answers.unknown === 'expectations' ? 'If the other child understood cleanup as an instruction to dismantle everything, clarify the routine with both children.'
              : 'If Maya had asked for help, check what kind of help she wanted before inviting the other child back into the task.'}</p>
            <p>Use the next screen to check whether your response follows from those cues and how your selected unknown could change it.</p>
          </div> : <div className="activity-grid transfer-grid">
            <div>{transfer.questions.map(item => <Select key={item.id} {...item} {...fields} />)}</div>
            <div>
              <Writing id="response" label="What would you try first, and why does it fit?" {...fields} />
              <Writing id="change" label="What new information could change your response?" {...fields} />
            </div>
          </div>}
        </>];
      case 'rubric':
        return ['Evaluate Your Decision-Making', <>
          <p>Review your cleanup response against each criterion. Go back to revise if needed.</p>
          <div className="activity-grid rubric-grid">
            <fieldset className="choices">
              <legend className="sr-only">Five self-check criteria</legend>
              {rubric.map(([key, label, description]) => <label className="choice" key={key}>
                <input type="checkbox" required checked={Boolean(answers[key])} onChange={event => update(key, event.target.checked ? 'checked' : '')} />
                <span><strong>{label}</strong> · {description}</span>
              </label>)}
            </fieldset>
            <div>
              <h2>Your cleanup response</h2>
              <dl className="review-list compact">
                {transferReview(state.transfer).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
              <button className="copy-button" type="button" onClick={copyTransfer}>Copy cleanup response</button>
              <p className="secondary" role="status">{copyStatus}</p>
            </div>
          </div>
        </>];
    }
  }

  return <form id={formId} onSubmit={submit}>
    <div ref={heading} tabIndex={-1}><h1>{title}</h1>
      {reviewed && <p className="sr-only">Feedback is available below.</p>}
    </div>
    {content}
  </form>;
}
