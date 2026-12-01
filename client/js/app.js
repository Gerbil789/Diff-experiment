const QUESTION_POOL = {
  code: [
    // Python (C1 - C7)
    {
      id: "C1",
      prompt: "REVIEW TASK: Raise child age limit from 12 to 14; keep student and adult fares unchanged.",
      before: "def fare(age, student):\n  if age < 12: return 5\n  if student: return 8\n  return 10",
      after: "def fare(age, student):\n  if age < 14: return 5\n  if student: return 9\n  return 10",
      isCorrect: false,
      note: "Student fare also changed from 8 to 9."
    },
    {
      id: "C2",
      prompt: "REVIEW TASK: Set shipping fee to 0 for orders over 100; keep standard fee at 12.",
      before: "def shipping_cost(total):\n  if total > 100:\n    return 0\n  return 12",
      after: "def shipping_cost(total):\n  if total >= 100:\n    return 0\n  return 12",
      isCorrect: false,
      note: "Threshold changed from strict '>' to '>=' (orders of exactly 100 now get free shipping)."
    },
    {
      id: "C3",
      prompt: "REVIEW TASK: Increase overtime multiplier from 1.5 to 2.0; keep base rate unchanged.",
      before: "def pay(hours, rate):\n  if hours > 40:\n    return (hours - 40) * rate * 1.5\n  return hours * rate",
      after: "def pay(hours, rate):\n  if hours > 40:\n    return (hours - 40) * rate * 2.0\n  return hours * rate",
      isCorrect: true,
      note: "Only the overtime multiplier changed from 1.5 to 2.0."
    },
    {
      id: "C4",
      prompt: "REVIEW TASK: Allow free entry for members; keep non-member fee at 25.",
      before: "def ticket_price(is_member):\n  if is_member:\n    return 10\n  return 25",
      after: "def ticket_price(is_member):\n  if is_member:\n    return 0\n  return 25",
      isCorrect: true,
      note: "Member price became 0 while non-member price stayed 25."
    },
    {
      id: "C5",
      prompt: "REVIEW TASK: Lower loyalty points threshold from 500 to 300; keep discount at 15%.",
      before: "def discount(points):\n  if points >= 500:\n    return 0.15\n  return 0.0",
      after: "def discount(points):\n  if points >= 300:\n    return 0.10\n  return 0.0",
      isCorrect: false,
      note: "Discount changed from 0.15 to 0.10."
    },
    {
      id: "C6",
      prompt: "REVIEW TASK: Cap baggage weight limit at 23 kg; keep carry-on limit at 8 kg.",
      before: "def check_bag(checked_kg, cabin_kg):\n  if checked_kg > 20 or cabin_kg > 8:\n    return False\n  return True",
      after: "def check_bag(checked_kg, cabin_kg):\n  if checked_kg > 23 or cabin_kg > 8:\n    return False\n  return True",
      isCorrect: true,
      note: "Checked bag limit changed from 20 to 23; cabin limit stayed 8."
    },
    {
      id: "C7",
      prompt: "REVIEW TASK: Set late fee to 15 after 3 days; keep grace period at 3 days.",
      before: "def late_fee(days_late):\n  if days_late <= 3:\n    return 0\n  return 10",
      after: "def late_fee(days_late):\n  if days_late <= 3:\n    return 0\n  return 15",
      isCorrect: true,
      note: "Grace period stayed <= 3 and late fee increased from 10 to 15."
    },

    // C (C8 - C13)
    {
      id: "C8",
      prompt: "REVIEW TASK: Increase max retries to 5 and timeout to 60; keep buffer size at 256.",
      before: "typedef struct {\n  int max_retries;\n  int timeout_sec;\n  int buf_size;\n} Config;\n\nvoid init_cfg(Config *c) {\n  c->max_retries = 3;\n  c->timeout_sec = 30;\n  c->buf_size = 256;\n}",
      after: "typedef struct {\n  int max_retries;\n  int timeout_sec;\n  int buf_size;\n} Config;\n\nvoid init_cfg(Config *c) {\n  c->max_retries = 5;\n  c->timeout_sec = 60;\n  c->buf_size = 256;\n}",
      isCorrect: true,
      note: "max_retries and timeout_sec updated; buf_size remained 256."
    },
    {
      id: "C9",
      prompt: "REVIEW TASK: Raise min speed from 10 to 20; keep max speed at 120.",
      before: "int clamp_speed(int v) {\n  if (v < 10) return 10;\n  if (v > 120) return 120;\n  return v;\n}",
      after: "int clamp_speed(int v) {\n  if (v < 20) return 20;\n  if (v > 100) return 100;\n  return v;\n}",
      isCorrect: false,
      note: "Max speed was also changed from 120 to 100."
    },
    {
      id: "C10",
      prompt: "REVIEW TASK: Grant admin access only when role is 2 and verified is 1.",
      before: "int can_edit(int role, int verified) {\n  if (role == 1 && verified == 1) return 1;\n  return 0;\n}",
      after: "int can_edit(int role, int verified) {\n  if (role == 2 && verified == 1) return 1;\n  return 0;\n}",
      isCorrect: true,
      note: "Role requirement changed from 1 to 2 while keeping verified == 1."
    },
    {
      id: "C11",
      prompt: "REVIEW TASK: Charge 5 per item up to 10 items, then 3 per extra item.",
      before: "int total_cost(int n) {\n  if (n <= 10) return n * 5;\n  return 10 * 5 + (n - 10) * 4;\n}",
      after: "int total_cost(int n) {\n  if (n <= 10) return n * 5;\n  return 10 * 5 + (n - 10) * 3;\n}",
      isCorrect: true,
      note: "Base rate stayed 5 for <= 10 items and extra rate changed from 4 to 3."
    },
    {
      id: "C12",
      prompt: "REVIEW TASK: Apply 20% surcharge when priority is 1; keep standard cost unchanged.",
      before: "double calc_fee(double base, int priority) {\n  if (priority == 1) return base * 1.1;\n  return base;\n}",
      after: "double calc_fee(double base, int priority) {\n  if (priority == 1) return base * 1.2;\n  return base + 2.0;\n}",
      isCorrect: false,
      note: "Non-priority return value also changed from base to base + 2.0."
    },
    {
      id: "C13",
      prompt: "REVIEW TASK: Require temperature between 18 and 24 inclusive.",
      before: "int temp_ok(int t) {\n  if (t < 15 || t > 24) return 0;\n  return 1;\n}",
      after: "int temp_ok(int t) {\n  if (t < 18 || t > 24) return 0;\n  return 1;\n}",
      isCorrect: true,
      note: "Lower bound changed from 15 to 18; upper bound stayed 24."
    },

    // JavaScript (C14 - C20)
    {
      id: "C14",
      prompt: "REVIEW TASK: Give 10% student discount; keep VIP discount at 25%.",
      before: "function getRate(user) {\n  if (user.vip) return 0.75;\n  if (user.student) return 0.95;\n  return 1.0;\n}",
      after: "function getRate(user) {\n  if (user.vip) return 0.75;\n  if (user.student) return 0.90;\n  return 1.0;\n}",
      isCorrect: true,
      note: "Student multiplier became 0.90 (10% off); VIP and normal rates stayed unchanged."
    },
    {
      id: "C15",
      prompt: "REVIEW TASK: Allow login if active is true and attempts < 3.",
      before: "function canLogin(active, attempts) {\n  if (!active) return false;\n  if (attempts >= 5) return false;\n  return true;\n}",
      after: "function canLogin(active, attempts) {\n  if (!active) return false;\n  if (attempts >= 3) return false;\n  return true;\n}",
      isCorrect: true,
      note: "Max attempts changed from 5 to 3 while keeping !active check."
    },
    {
      id: "C16",
      prompt: "REVIEW TASK: Set trial period to 14 days; keep standard plan price at 29.",
      before: "function billing(isTrial) {\n  if (isTrial) {\n    return { days: 7, price: 0 };\n  }\n  return { days: 30, price: 29 };\n}",
      after: "function billing(isTrial) {\n  if (isTrial) {\n    return { days: 14, price: 0 };\n  }\n  return { days: 30, price: 39 };\n}",
      isCorrect: false,
      note: "Standard plan price also changed from 29 to 39."
    },
    {
      id: "C17",
      prompt: "REVIEW TASK: Apply 5% bulk discount for 5 or more items; keep single item price at 12.",
      before: "function unitPrice(qty) {\n  if (qty >= 5) return 10.8;\n  return 12;\n}",
      after: "function unitPrice(qty) {\n  if (qty >= 5) return 11.4;\n  return 12;\n}",
      isCorrect: true,
      note: "Bulk price for 5+ items changed from 10.8 to 11.4 (5% off 12); single item price stayed 12."
    },
    {
      id: "C18",
      prompt: "REVIEW TASK: Block bookings under age 18; keep group size cap at 6.",
      before: "function canBook(age, groupSize) {\n  if (age < 16) return false;\n  if (groupSize > 6) return false;\n  return true;\n}",
      after: "function canBook(age, groupSize) {\n  if (age < 18) return false;\n  if (groupSize > 6) return false;\n  return true;\n}",
      isCorrect: true,
      note: "Age minimum updated to 18 and group cap remained 6."
    },
    {
      id: "C19",
      prompt: "REVIEW TASK: Waiver full fee if score > 90; keep half fee for score >= 75.",
      before: "function feeFactor(score) {\n  if (score > 90) return 0;\n  if (score >= 75) return 0.5;\n  return 1;\n}",
      after: "function feeFactor(score) {\n  if (score > 90) return 0;\n  if (score >= 80) return 0.5;\n  return 1;\n}",
      isCorrect: false,
      note: "Half-fee threshold changed from >= 75 to >= 80."
    },
    {
      id: "C20",
      prompt: "REVIEW TASK: Set express delivery fee to 8; keep standard delivery fee at 4.",
      before: "function deliveryFee(express) {\n  if (express) return 6;\n  return 4;\n}",
      after: "function deliveryFee(express) {\n  if (express) return 8;\n  return 4;\n}",
      isCorrect: true,
      note: "Express fee changed from 6 to 8; standard fee stayed 4."
    }
  ],

  text: [
    {
      id: "T1",
      prompt: "REVIEW TASK: Raise child age limit from 12 to 14; keep student and adult fares unchanged.",
      before: "Visitors under 12 pay CHF 5.\nStudents pay CHF 8.\nAll other visitors pay CHF 10.",
      after: "Visitors under 14 pay CHF 5.\nStudents pay CHF 9.\nAll other visitors pay CHF 10.",
      isCorrect: false,
      note: "Student fare also changed from CHF 8 to CHF 9."
    },
    {
      id: "T2",
      prompt: "REVIEW TASK: Set shipping fee to CHF 0 for orders over 100; keep standard fee at CHF 12.",
      before: "Orders over CHF 100 have free shipping.\nOrders of CHF 100 or less cost CHF 12 to ship.",
      after: "Orders of CHF 100 or more have free shipping.\nOrders under CHF 100 cost CHF 12 to ship.",
      isCorrect: false,
      note: "Threshold changed from over CHF 100 to CHF 100 or more."
    },
    {
      id: "T3",
      prompt: "REVIEW TASK: Increase overtime multiplier from 1.5x to 2.0x; keep base rate unchanged.",
      before: "Hours above 40 per week are paid at 1.5x hourly rate.\nHours up to 40 are paid at the regular hourly rate.",
      after: "Hours above 40 per week are paid at 2.0x hourly rate.\nHours up to 40 are paid at the regular hourly rate.",
      isCorrect: true,
      note: "Only the overtime rate changed from 1.5x to 2.0x."
    },
    {
      id: "T4",
      prompt: "REVIEW TASK: Allow free entry for members; keep non-member fee at CHF 25.",
      before: "Members pay CHF 10 for entry.\nNon-members pay CHF 25 for entry.",
      after: "Members pay CHF 0 for entry.\nNon-members pay CHF 25 for entry.",
      isCorrect: true,
      note: "Member entry is now free while non-member entry remains CHF 25."
    },
    {
      id: "T5",
      prompt: "REVIEW TASK: Lower loyalty points threshold from 500 to 300; keep discount at 15%.",
      before: "Members with 500 or more points receive a 15% discount.\nMembers with fewer points receive no discount.",
      after: "Members with 300 or more points receive a 10% discount.\nMembers with fewer points receive no discount.",
      isCorrect: false,
      note: "The discount also changed from 15% to 10%."
    },
    {
      id: "T6",
      prompt: "REVIEW TASK: Cap baggage weight limit at 23 kg; keep carry-on limit at 8 kg.",
      before: "Checked luggage must not exceed 20 kg.\nCarry-on bags must not exceed 8 kg.",
      after: "Checked luggage must not exceed 23 kg.\nCarry-on bags must not exceed 8 kg.",
      isCorrect: true,
      note: "Checked luggage limit changed to 23 kg and carry-on stayed 8 kg."
    },
    {
      id: "T7",
      prompt: "REVIEW TASK: Set late fee to CHF 15 after 3 days; keep grace period at 3 days.",
      before: "Returns within 3 days have no fee.\nReturns after 3 days incur a CHF 10 late fee.",
      after: "Returns within 3 days have no fee.\nReturns after 3 days incur a CHF 15 late fee.",
      isCorrect: true,
      note: "Grace period remained 3 days and the late fee increased to CHF 15."
    },
    {
      id: "T8",
      prompt: "REVIEW TASK: Increase max retries to 5 and timeout to 60s; keep buffer size at 256.",
      before: "Up to 3 connection retries are allowed.\nRequest timeout is 30 seconds.\nBuffer size is 256.",
      after: "Up to 5 connection retries are allowed.\nRequest timeout is 60 seconds.\nBuffer size is 256.",
      isCorrect: true,
      note: "Retries and timeout updated while buffer size stayed 256."
    },
    {
      id: "T9",
      prompt: "REVIEW TASK: Raise min speed from 10 to 20 km/h; keep max speed at 120 km/h.",
      before: "Minimum speed on the lane is 10 km/h.\nMaximum speed on the lane is 120 km/h.",
      after: "Minimum speed on the lane is 20 km/h.\nMaximum speed on the lane is 100 km/h.",
      isCorrect: false,
      note: "Maximum speed also changed from 120 km/h to 100 km/h."
    },
    {
      id: "T10",
      prompt: "REVIEW TASK: Grant editor access only when role is Senior and email is verified.",
      before: "Editors must have Junior role and a verified email.\nAll other users cannot edit.",
      after: "Editors must have Senior role and a verified email.\nAll other users cannot edit.",
      isCorrect: true,
      note: "Role changed to Senior while keeping verified email required."
    },
    {
      id: "T11",
      prompt: "REVIEW TASK: Charge CHF 5 per item up to 10 items, then CHF 3 per extra item.",
      before: "First 10 items cost CHF 5 each.\nAdditional items cost CHF 4 each.",
      after: "First 10 items cost CHF 5 each.\nAdditional items cost CHF 3 each.",
      isCorrect: true,
      note: "First 10 items stayed CHF 5 each and extra items changed to CHF 3."
    },
    {
      id: "T12",
      prompt: "REVIEW TASK: Apply 20% surcharge for urgent requests; keep normal fee unchanged.",
      before: "Urgent requests have a 10% surcharge.\nNormal requests pay the base fee.",
      after: "Urgent requests have a 20% surcharge.\nNormal requests pay the base fee plus CHF 2.",
      isCorrect: false,
      note: "Normal requests also gained an extra CHF 2 fee."
    },
    {
      id: "T13",
      prompt: "REVIEW TASK: Require room temperature between 18°C and 24°C inclusive.",
      before: "Temperature must not drop below 15°C or exceed 24°C.\nValues inside this range are valid.",
      after: "Temperature must not drop below 18°C or exceed 24°C.\nValues inside this range are valid.",
      isCorrect: true,
      note: "Minimum temperature changed from 15°C to 18°C; maximum stayed 24°C."
    },
    {
      id: "T14",
      prompt: "REVIEW TASK: Give 10% student discount; keep VIP discount at 25%.",
      before: "VIP members get 25% off.\nStudents get 5% off.\nStandard visitors get no discount.",
      after: "VIP members get 25% off.\nStudents get 10% off.\nStandard visitors get no discount.",
      isCorrect: true,
      note: "Student discount changed from 5% to 10%; VIP and standard stayed unchanged."
    },
    {
      id: "T15",
      prompt: "REVIEW TASK: Allow login if account is active and failed attempts are under 3.",
      before: "Inactive accounts cannot log in.\nAccounts with 5 or more failed attempts are locked.",
      after: "Inactive accounts cannot log in.\nAccounts with 3 or more failed attempts are locked.",
      isCorrect: true,
      note: "Lockout threshold changed from 5 to 3 failed attempts."
    },
    {
      id: "T16",
      prompt: "REVIEW TASK: Set trial period to 14 days; keep standard plan price at CHF 29.",
      before: "Trial accounts last 7 days for CHF 0.\nStandard plan costs CHF 29 per month.",
      after: "Trial accounts last 14 days for CHF 0.\nStandard plan costs CHF 39 per month.",
      isCorrect: false,
      note: "Standard plan price also changed from CHF 29 to CHF 39."
    },
    {
      id: "T17",
      prompt: "REVIEW TASK: Apply 5% bulk discount for 5 or more items; keep single item price at CHF 12.",
      before: "Buying 5 or more items gives 10% off.\nBuying fewer than 5 items costs CHF 12 each.",
      after: "Buying 5 or more items gives 5% off.\nBuying fewer than 5 items costs CHF 12 each.",
      isCorrect: true,
      note: "Bulk discount changed from 10% to 5% off while single item price remained CHF 12."
    },
    {
      id: "T18",
      prompt: "REVIEW TASK: Block bookings under age 18; keep group size cap at 6 people.",
      before: "Participants under 16 cannot book.\nGroups cannot exceed 6 people.",
      after: "Participants under 18 cannot book.\nGroups cannot exceed 6 people.",
      isCorrect: true,
      note: "Minimum age increased to 18 and group cap stayed 6."
    },
    {
      id: "T19",
      prompt: "REVIEW TASK: Waive full fee for scores over 90; keep half fee for scores 75 or above.",
      before: "Scores over 90 pay nothing.\nScores of 75 or above pay half fee.\nAll other scores pay full fee.",
      after: "Scores over 90 pay nothing.\nScores of 80 or above pay half fee.\nAll other scores pay full fee.",
      isCorrect: false,
      note: "Half-fee threshold changed from 75 to 80."
    },
    {
      id: "T20",
      prompt: "REVIEW TASK: Set express delivery fee to CHF 8; keep standard delivery fee at CHF 4.",
      before: "Express delivery costs CHF 6.\nStandard delivery costs CHF 4.",
      after: "Express delivery costs CHF 8.\nStandard delivery costs CHF 4.",
      isCorrect: true,
      note: "Express delivery changed from CHF 6 to CHF 8; standard stayed CHF 4."
    }
  ]
};

function generateParticipantId() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

let state = {
  participantId: generateParticipantId(),
  userSelection: { codeFamiliarity: '', diffExperience: '' },
  pilotTasks: [],
  currentPilotIndex: 0,
  tasks: [],
  currentTaskIndex: 0,
  taskStartTime: 0,
  results: []
};

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function handleOnboardingSubmit(e) {
  e.preventDefault();
  state.userSelection.codeFamiliarity = document.getElementById('code-familiarity').value;
  state.userSelection.diffExperience = document.getElementById('diff-experience').value;

  const pool = QUESTION_POOL[state.userSelection.codeFamiliarity] || QUESTION_POOL.code;
  const shuffledPool = shuffleArray(pool);

  const pilotLayouts = shuffleArray(['unified', 'side-by-side']);
  state.pilotTasks = shuffledPool.slice(0, 2).map((q, idx) => ({
    ...q,
    layout: pilotLayouts[idx]
  }));
  state.currentPilotIndex = 0;

  const mainQuestions = shuffledPool.slice(2, 18);
  state.tasks = mainQuestions.map((q, idx) => ({
    ...q,
    layout: idx % 2 === 0 ? 'unified' : 'side-by-side'
  }));
  state.currentTaskIndex = 0;
  state.results = [];

  showStep('step-pilot');
  renderCurrentPilot();
}

function renderCurrentPilot() {
  const pilot = state.pilotTasks[state.currentPilotIndex];
  document.getElementById('pilot-progress').innerText = `Example ${state.currentPilotIndex + 1} of ${state.pilotTasks.length}`;
  document.getElementById('pilot-prompt').innerText = pilot.prompt;

  const container = document.getElementById('pilot-diff-container');
  container.innerHTML = (pilot.layout === 'unified')
    ? renderUnified(pilot.before, pilot.after)
    : renderSideBySide(pilot.before, pilot.after);

  document.getElementById('pilot-choice-buttons').classList.remove('hidden');
  document.getElementById('pilot-feedback-box').classList.add('hidden');
}

function submitPilotAnswer(userChoice) {
  const pilot = state.pilotTasks[state.currentPilotIndex];
  const isRight = userChoice === pilot.isCorrect;
  const expectedLabel = pilot.isCorrect ? 'Yes' : 'No';
  const userLabel = userChoice ? 'Yes' : 'No';

  document.getElementById('pilot-choice-buttons').classList.add('hidden');

  const banner = document.getElementById('pilot-feedback-banner');
  banner.className = isRight
    ? 'p-4 rounded-lg border bg-emerald-50 border-emerald-200 text-emerald-900 text-sm'
    : 'p-4 rounded-lg border bg-rose-50 border-rose-200 text-rose-900 text-sm';

  banner.innerHTML = `
    <p class="font-bold mb-1">
      ${isRight ? 'Correct!' : 'Incorrect.'} You answered <strong>${userLabel}</strong>; the correct answer is <strong>${expectedLabel}</strong>.
    </p>
    <p>${escapeHtml(pilot.note || '')}</p>
  `;

  const nextBtn = document.getElementById('pilot-next-btn');
  nextBtn.innerText = state.currentPilotIndex < state.pilotTasks.length - 1
    ? 'Next'
    : 'Next';

  document.getElementById('pilot-feedback-box').classList.remove('hidden');
}

function handlePilotNext() {
  state.currentPilotIndex++;
  if (state.currentPilotIndex < state.pilotTasks.length) {
    renderCurrentPilot();
  } else {
    showStep('step-task');
    renderCurrentTask();
  }
}

function renderCurrentTask() {
  const task = state.tasks[state.currentTaskIndex];
  document.getElementById('task-progress').innerText = `Task ${state.currentTaskIndex + 1} of ${state.tasks.length}`;
  document.getElementById('task-prompt').innerText = task.prompt;

  const container = document.getElementById('diff-container');
  container.innerHTML = (task.layout === 'unified')
    ? renderUnified(task.before, task.after)
    : renderSideBySide(task.before, task.after);

  state.taskStartTime = performance.now();
}

function recordAnswer(userSelection) {
  const timeTakenMs = Math.round(performance.now() - state.taskStartTime);
  const task = state.tasks[state.currentTaskIndex];
  const answeredCorrectly = userSelection === task.isCorrect;

  state.results.push({
    taskNumber: state.currentTaskIndex + 1,
    id: task.id,
    prompt: task.prompt,
    expectedAnswer: task.isCorrect,
    userSelection: userSelection,
    isCorrect: answeredCorrectly,
    layout: task.layout,
    timeTakenMs: timeTakenMs
  });

  state.currentTaskIndex++;
  if (state.currentTaskIndex < state.tasks.length) {
    renderCurrentTask();
  } else {
    renderStatistics();
    document.getElementById('thank-you-view').classList.remove('hidden');
    document.getElementById('results-view').classList.add('hidden');
    showStep('step-complete');
    submitCsvResults();
  }
}

function openResultsView() {
  document.getElementById('thank-you-view').classList.add('hidden');
  document.getElementById('results-view').classList.remove('hidden');
}

function backToThankYouView() {
  document.getElementById('results-view').classList.add('hidden');
  document.getElementById('thank-you-view').classList.remove('hidden');
}

function csvCell(value) {
  const str = String(value ?? '');
  return `"${str.replace(/"/g, '""')}"`;
}

function buildResultsCsv() {
  const headers = [
    'participant_id',
    'track',
    'diff_experience',
    'task_number',
    'question_id',
    'format',
    'expected_yes',
    'user_answered_yes',
    'is_correct',
    'time_taken_ms'
  ];

  const rows = state.results.map((r) => [
    state.participantId,
    state.userSelection.codeFamiliarity,
    state.userSelection.diffExperience,
    r.taskNumber,
    r.id,
    r.layout,
    r.expectedAnswer,
    r.userSelection,
    r.isCorrect,
    r.timeTakenMs
  ].map(csvCell).join(','));

  return [headers.join(','), ...rows].join('\n');
}

function renderStatistics() {
  const total = state.results.length;
  const correctCount = state.results.filter((r) => r.isCorrect).length;
  const incorrectCount = total - correctCount;
  const accuracyPct = total > 0 ? ((correctCount / total) * 100).toFixed(1) : '0.0';

  const formats = ['unified', 'side-by-side'];
  const formatRows = formats.map((fmt) => {
    const subset = state.results.filter((r) => r.layout === fmt);
    const fmtCorrect = subset.filter((r) => r.isCorrect).length;
    const fmtIncorrect = subset.length - fmtCorrect;
    const avgMs = subset.length > 0
      ? Math.round(subset.reduce((acc, item) => acc + item.timeTakenMs, 0) / subset.length)
      : 0;
    const label = fmt === 'unified' ? 'Unified Diff' : 'Side-by-Side Diff';

    return `
      <tr class="border-t border-slate-200">
        <td class="py-2.5 px-3 font-medium text-slate-800">${label}</td>
        <td class="py-2.5 px-3 text-emerald-700 font-semibold">${fmtCorrect}</td>
        <td class="py-2.5 px-3 text-rose-700 font-semibold">${fmtIncorrect}</td>
        <td class="py-2.5 px-3 text-slate-600">${subset.length}</td>
        <td class="py-2.5 px-3 text-slate-600">${avgMs} ms</td>
      </tr>
    `;
  }).join('');

  const incorrectResults = state.results.filter((r) => !r.isCorrect);
  const originalPool = QUESTION_POOL[state.userSelection.codeFamiliarity] || QUESTION_POOL.code;

  let incorrectDetailsHtml = '';
  if (incorrectResults.length > 0) {
    const items = incorrectResults.map((r) => {
      const questionDef = originalPool.find((q) => q.id === r.id);
      const noteText = questionDef ? questionDef.note : '';
      const userChoiceStr = r.userSelection ? 'Yes' : 'No';
      const expectedStr = r.expectedAnswer ? 'Yes' : 'No';

      const diffHtml = questionDef
        ? (r.layout === 'unified'
          ? renderUnified(questionDef.before, questionDef.after)
          : renderSideBySide(questionDef.before, questionDef.after))
        : '';

      return `
        <div class="p-3 bg-rose-50 border border-rose-200 rounded-lg space-y-2 text-sm min-w-0">
          <div class="font-bold text-rose-900">
            Task ${r.taskNumber} (${r.id}): <span class="font-normal text-slate-700">${escapeHtml(r.prompt)}</span>
          </div>
          <div class="text-xs text-rose-800">
            Your Answer: <span class="font-semibold">${userChoiceStr}</span> |
            Correct Answer: <span class="font-semibold">${expectedStr}</span> |
            Layout: <span class="capitalize font-semibold">${r.layout}</span>
          </div>
          ${diffHtml ? `<div class="font-mono text-xs min-w-0">${diffHtml}</div>` : ''}
          ${noteText ? `<div class="text-slate-700 text-xs pt-1 border-t border-rose-200/60"><strong>Why it's incorrect:</strong> ${escapeHtml(noteText)}</div>` : ''}
        </div>
      `;
    }).join('');

    incorrectDetailsHtml = `
      <div class="space-y-3 pt-2">
        <h3 class="text-base font-bold text-slate-800">Incorrect Answers Breakdown</h3>
        <div class="space-y-3">
          ${items}
        </div>
      </div>
    `;
  } else {
    incorrectDetailsHtml = `
      <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-sm font-semibold text-center">
        Great job! You answered all questions correctly.
      </div>
    `;
  }

  document.getElementById('stats-summary').innerHTML = `
    <div class="grid grid-cols-3 gap-3 text-center">
      <div class="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
        <div class="text-2xl font-bold text-emerald-700">${correctCount}</div>
        <div class="text-xs font-medium text-emerald-800">Correct Answers</div>
      </div>
      <div class="bg-rose-50 border border-rose-200 rounded-lg p-3">
        <div class="text-2xl font-bold text-rose-700">${incorrectCount}</div>
        <div class="text-xs font-medium text-rose-800">Incorrect Answers</div>
      </div>
      <div class="bg-slate-100 border border-slate-200 rounded-lg p-3">
        <div class="text-2xl font-bold text-slate-800">${accuracyPct}%</div>
        <div class="text-xs font-medium text-slate-600">Overall Accuracy (${total} tasks)</div>
      </div>
    </div>

    <div class="overflow-x-auto border border-slate-200 rounded-lg">
      <table class="w-full text-sm text-left">
        <thead class="bg-slate-100 text-slate-700 text-xs uppercase">
          <tr>
            <th class="py-2.5 px-3">Format</th>
            <th class="py-2.5 px-3">Correct</th>
            <th class="py-2.5 px-3">Incorrect</th>
            <th class="py-2.5 px-3">Tasks</th>
            <th class="py-2.5 px-3">Avg. Time</th>
          </tr>
        </thead>
        <tbody>
          ${formatRows}
        </tbody>
      </table>
    </div>

    ${incorrectDetailsHtml}
  `;
}

async function submitCsvResults() {
  const csvPayload = buildResultsCsv();

  try {
    const targetUrl = new URL('/api/results', window.location.protocol + '//' + window.location.host);
    const res = await fetch(targetUrl.href, {
      method: 'POST',
      headers: { 'Content-Type': 'text/csv;charset=utf-8' },
      body: csvPayload
    });

  } catch (err) {
    console.error(err);
  }
}

function showStep(stepId) {
  ['step-welcome', 'step-onboarding', 'step-pilot', 'step-task', 'step-complete'].forEach((id) => {
    document.getElementById(id).classList.toggle('hidden', id !== stepId);
  });
}

function tokenizeLine(line) {
  return line.match(/[A-Za-z0-9_]+|[^\sA-Za-z0-9_]+|\s+/g) || [];
}

function diffTokens(origTokens, modTokens) {
  const m = origTokens.length;
  const n = modTokens.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (origTokens[i] === modTokens[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const origMarked = [];
  const modMarked = [];
  let i = 0;
  let j = 0;

  while (i < m && j < n) {
    if (origTokens[i] === modTokens[j]) {
      origMarked.push({ text: origTokens[i], changed: false });
      modMarked.push({ text: modTokens[j], changed: false });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      origMarked.push({ text: origTokens[i], changed: true });
      i++;
    } else {
      modMarked.push({ text: modTokens[j], changed: true });
      j++;
    }
  }

  while (i < m) {
    origMarked.push({ text: origTokens[i], changed: true });
    i++;
  }
  while (j < n) {
    modMarked.push({ text: modTokens[j], changed: true });
    j++;
  }

  return { origMarked, modMarked };
}

function renderInlineHighlighted(line, markedTokens, highlightClass) {
  if (!markedTokens || markedTokens.length === 0) {
    return escapeHtml(line);
  }
  return markedTokens
    .map((tok) => {
      const escaped = escapeHtml(tok.text);
      if (!tok.changed || !tok.text.trim()) {
        return escaped;
      }
      return `<span class="${highlightClass} rounded-sm px-0.5 font-semibold">${escaped}</span>`;
    })
    .join('');
}

function renderUnified(orig, mod) {
  const o = orig.trim().split('\n');
  const m = mod.trim().split('\n');
  let html = `<div class="border border-slate-300 rounded bg-slate-900 text-slate-100 p-4 leading-relaxed font-mono text-xs md:text-sm min-w-0">`;

  let i = 0;
  let j = 0;
  while (i < o.length || j < m.length) {
    if (i < o.length && j < m.length && o[i] === m[j]) {
      html += `<div class="text-slate-300 px-2 py-0.5 whitespace-pre-wrap break-words">  ${escapeHtml(o[i])}</div>`;
      i++;
      j++;
    } else if (i < o.length && j < m.length && o[i] !== m[j]) {
      const { origMarked, modMarked } = diffTokens(tokenizeLine(o[i]), tokenizeLine(m[j]));
      html += `<div class="bg-rose-950/80 text-rose-200 px-2 py-0.5 whitespace-pre-wrap break-words">- ${renderInlineHighlighted(o[i], origMarked, 'bg-rose-600/70 text-white')}</div>`;
      html += `<div class="bg-emerald-950/80 text-emerald-200 px-2 py-0.5 whitespace-pre-wrap break-words">+ ${renderInlineHighlighted(m[j], modMarked, 'bg-emerald-600/70 text-white')}</div>`;
      i++;
      j++;
    } else {
      if (i < o.length) {
        html += `<div class="bg-rose-950/80 text-rose-200 px-2 py-0.5 whitespace-pre-wrap break-words">- ${escapeHtml(o[i])}</div>`;
        i++;
      }
      if (j < m.length) {
        html += `<div class="bg-emerald-950/80 text-emerald-200 px-2 py-0.5 whitespace-pre-wrap break-words">+ ${escapeHtml(m[j])}</div>`;
        j++;
      }
    }
  }

  return html + `</div>`;
}

function renderSideBySide(orig, mod) {
  const o = orig.trim().split('\n');
  const m = mod.trim().split('\n');
  const max = Math.max(o.length, m.length);
  let left = '';
  let right = '';

  for (let k = 0; k < max; k++) {
    const lLine = o[k] || '';
    const rLine = m[k] || '';
    const diff = lLine !== rLine;

    if (diff && lLine && rLine) {
      const { origMarked, modMarked } = diffTokens(tokenizeLine(lLine), tokenizeLine(rLine));
      left += `<div class="bg-rose-950/80 text-rose-200 px-2 py-0.5 whitespace-pre-wrap break-words">${renderInlineHighlighted(lLine, origMarked, 'bg-rose-600/70 text-white')}</div>`;
      right += `<div class="bg-emerald-950/80 text-emerald-200 px-2 py-0.5 whitespace-pre-wrap break-words">${renderInlineHighlighted(rLine, modMarked, 'bg-emerald-600/70 text-white')}</div>`;
    } else {
      left += `<div class="${diff && lLine ? 'bg-rose-950/80 text-rose-200' : 'text-slate-300'} px-2 py-0.5 whitespace-pre-wrap break-words">${escapeHtml(lLine)}</div>`;
      right += `<div class="${diff && rLine ? 'bg-emerald-950/80 text-emerald-200' : 'text-slate-300'} px-2 py-0.5 whitespace-pre-wrap break-words">${escapeHtml(rLine)}</div>`;
    }
  }

  return `
    <div class="grid grid-cols-2 gap-2 border border-slate-300 rounded bg-slate-900 text-slate-100 p-4 font-mono text-xs md:text-sm min-w-0">
      <div class="min-w-0"><div class="text-slate-500 border-b border-slate-700 pb-1 mb-2 font-bold uppercase">Before</div>${left}</div>
      <div class="min-w-0"><div class="text-slate-500 border-b border-slate-700 pb-1 mb-2 font-bold uppercase">After</div>${right}</div>
    </div>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>');
}