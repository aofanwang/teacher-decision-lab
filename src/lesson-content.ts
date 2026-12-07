export const lesson = {
  number: '01',
  title: 'Navigating Classroom Conflict',
  description: 'Practice deciding what needs attention first when two preschoolers want the same toy.',
};

export const categories = [
  { id: 'observation', label: 'Observation' },
  { id: 'reported', label: 'Reported statement' },
  { id: 'assumption', label: 'Assumption' },
];

export const statements = [
  { id: 'holding', label: 'Both children are holding the truck.', category: 'observation', feedback: 'You can see both children gripping the truck.' },
  { id: 'took', label: 'Emma took the truck from Oliver.', category: 'assumption', feedback: 'You missed the beginning. Oliver makes this claim, but you did not see it happen.' },
  { id: 'crying', label: 'Emma is crying and pulling harder.', category: 'observation', feedback: 'The crying and stronger pulling are visible and audible cues.' },
  { id: 'selfish', label: 'Oliver is selfish.', category: 'assumption', feedback: 'Holding on is observable. “Selfish” assigns a motive or trait.' },
  { id: 'said', label: 'Both say they had the truck first.', category: 'reported', feedback: 'You heard both claims. That tells you what was said. Earlier use is still unknown.' },
];

export const priorities = [
  { id: 'A', label: 'Determine who first had the truck.', feedback: 'Finding out who used it first can help later. Right now both children are pulling forcefully, and asking who started could leave the physical risk in place.' },
  { id: 'B', label: 'Reduce injury risk and support regulation.', feedback: 'This is the strongest immediate priority here. The pulling is getting stronger and both children are distressed. A calm pause can reduce the risk and make later listening possible.' },
  { id: 'C', label: 'Agree on a sharing arrangement.', feedback: 'Sharing can matter once both children can participate. During the tugging, a plan may leave the risk in place and ask Emma to negotiate before she is ready.' },
];

export const reasons = [
  { id: 'B', label: 'Reduce injury risk and help both children settle.' },
  { id: 'A', label: 'Hear both children’s perspectives before drawing conclusions.' },
  { id: 'C', label: 'Give the children a role in working out a solution.' },
];

export const branches = [
  {
    id: 'A', label: 'Listen before solving',
    script: 'I can see you both want the truck. Can you tell me what happened?',
    outcome: 'Oliver says, “She grabbed it!” Emma says, “No! Mine!” They speak over each other and keep pulling. The truck slips to the floor. Neither child is injured, but both are startled.',
    supports: 'Invites both perspectives without premature blame.',
    limitation: 'During active pulling, asking for explanations may be poorly timed. Both children are talking over each other and neither can fully listen.',
    uncertainty: 'You still do not know how the disagreement began or whose account is accurate.',
    next: 'Help stop the pulling safely, support regulation, then listen to each child.',
    takeaway: 'Listening matters. Timing matters too.',
    considerations: [
      { id: 'risk', label: 'The pulling continued while both children tried to speak.', feedback: 'That timing matters. A safe pause can make a later conversation possible.' },
      { id: 'claim', label: 'Oliver’s claim establishes what Emma did.', feedback: 'Oliver’s words tell you his account. You still did not witness the beginning.' },
    ],
  },
  {
    id: 'B', label: 'Pause the conflict',
    script: 'I’m going to help you both stop pulling so nobody gets hurt. Then we can figure this out.',
    outcome: 'The teacher calmly makes space for both children to release the truck and sets it nearby. Oliver steps back. Emma cries, “But I was using it!” Oliver says, “I want it!”',
    supports: 'Reduces the immediate physical risk.',
    limitation: 'The pulling stops, but Emma is still crying and Oliver still wants the truck. The pause has not resolved their feelings or expectations.',
    uncertainty: 'You still do not know how each child came to believe it was their turn.',
    next: 'When both are ready, listen to their perspectives and clarify what happened without assigning blame.',
    takeaway: 'A safe pause gives you room to work toward a resolution.',
    considerations: [
      { id: 'expectations', label: 'Both children still have needs or expectations to hear.', feedback: 'Emma is still upset and Oliver still wants the truck. Listen when both are ready.' },
      { id: 'settled', label: 'Releasing the truck settled whose turn it is.', feedback: 'The release addresses the immediate risk. Whose turn comes next is still unresolved.' },
    ],
  },
  {
    id: 'C', label: 'Facilitate a solution',
    script: 'You both want to use the truck. What could we do so everyone gets a turn?',
    outcome: 'Oliver offers to use a timer. Emma says, “No! I want it now!” She keeps gripping the truck and crying.',
    supports: 'Encourages autonomy and negotiation by inviting children to propose a way forward.',
    limitation: 'Oliver can propose a timer while Emma is still distressed. Her grip and crying show the physical risk and need for support remain.',
    uncertainty: 'You do not yet know why Emma feels the turn is urgent or whether both children can participate in a plan.',
    next: 'Address safety and regulation, then revisit a collaborative solution when both can participate.',
    takeaway: 'Autonomy requires readiness and support.',
    considerations: [
      { id: 'readiness', label: 'Oliver and Emma show different readiness to negotiate.', feedback: 'Oliver offers an idea. Emma is still crying and holding on. Check safety and readiness first.' },
      { id: 'timer', label: 'Oliver’s timer suggestion shows both children are ready.', feedback: 'It tells you Oliver can suggest a plan. Emma’s continued distress is an important cue about her readiness.' },
    ],
  },
];

export const colleague = 'Emma was building with that truck earlier. She left to wash her hands. While she was away, Oliver saw it on the shelf and started using it.';

export const interpretations = [
  { id: 'A', label: 'Emma was clearly right.', feedback: 'Earlier use helps explain Emma’s expectation. You still do not know what the classroom expects children to do when leaving unfinished play.' },
  { id: 'B', label: 'Oliver was clearly right.', feedback: 'Finding the truck on the shelf helps explain Oliver’s expectation. You still do not know whether either child understood how unfinished play is saved.' },
  { id: 'C', label: 'Both children had understandable expectations.', feedback: 'This interpretation accounts for both details. Emma may have expected to return, and Oliver may have seen an available truck. Classroom expectations about saving unfinished play are still unknown.' },
];

export const evidence = [
  { id: 'emma', label: 'Emma was using it before she left to wash her hands.' },
  { id: 'oliver', label: 'Oliver found it on the shelf while Emma was away.' },
  { id: 'both', label: 'Both details together explain the different expectations.' },
];

export const updates = [
  { id: 'emma', label: 'Acknowledge Emma’s expectation of returning, then ask how unfinished play is saved.' },
  { id: 'oliver', label: 'Acknowledge that the shelf suggested availability to Oliver, then check what each child understood.' },
  { id: 'both', label: 'Name both expectations and check the classroom’s practice before deciding whose turn is next.' },
];

export const adaptations = [
  {
    id: "A",
    label: "Assign Ownership",
    script: "Emma had the truck first, so Oliver, you need to give it back.",
    feedback: "This response makes an immediate ownership decision based on Emma’s earlier use. The colleague’s account explains the sequence. The classroom’s expectations for saving unfinished play are still unknown. Before directing Oliver to return the truck, consider what each child needs and how to handle that expectation fairly.",
  },
  {
    id: "B",
    label: "Acknowledge Both Perspectives",
    script: "Emma, you were using the truck before washing your hands. Oliver, you saw it on the shelf and started playing. Let's talk about what we can do next.",
    feedback: "This response describes what happened without assigning blame or assuming either child's intentions. It acknowledges both perspectives and opens a conversation about what to do next. The teacher still needs to consider the children's readiness, classroom expectations, and a workable solution.",
    context: "The pulling has stopped and both children are starting to listen. That gives the teacher a chance to name what happened and invite both children to help decide what comes next.",
  },
  {
    id: "C",
    label: "Suggest Turn-Taking",
    script: "You both want the truck. Let's use a timer so you can take turns.",
    feedback: "This response offers a ready-made sharing strategy. A timer can make turns predictable if both children are ready, but introducing one now may skip their different expectations about the truck. Check whether a timer fits what the children need and the classroom’s turn-taking routine.",
  },
];

export const transfer = {
  scenario: 'At cleanup time, Maya (3) is building a block tower. Another child begins dismantling it. Maya pushes the child’s hand away and shouts, “Stop! That’s mine!”',
  questions: [
    { id: 'fact', label: 'What did you observe?', options: [
      { id: 'A', label: 'Maya wanted to keep every block.' },
      { id: 'B', label: 'Maya pushed the child’s hand away and shouted.' },
      { id: 'C', label: 'The other child meant to upset Maya.' },
    ] },
    { id: 'priority', label: 'What matters first?', options: [
      { id: 'A', label: 'Ask who owns the blocks.' },
      { id: 'B', label: 'Pause the contact safely and acknowledge Maya’s distress.' },
      { id: 'C', label: 'Ask both children to finish cleanup immediately.' },
    ] },
    { id: 'unknown', label: 'What unknown could change your next step?', options: [
      { id: 'saved', label: 'Whether unfinished structures can be saved.' },
      { id: 'expectations', label: 'What each child understood about the cleanup routine.' },
      { id: 'help', label: 'Whether Maya had asked for help with cleanup.' },
    ] },
  ],
};

export const rubric = [
  ['observation', 'Observation and inference', 'I identified what I saw or heard and kept intentions separate.'],
  ['safety', 'Safety and emotional readiness', 'I considered the push and distress before asking the children to talk or continue.'],
  ['context', 'Individual context', 'I considered what the tower meant to Maya and what the other child understood about cleanup.'],
  ['adaptability', 'Adaptability', 'I named information that could change my next response.'],
  ['explanation', 'Explanation', 'I explained why my first action fits a cue in this situation.'],
];
