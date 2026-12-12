import { writeFileSync } from "node:fs";

// Three fresh standup angles, judged on standup fit, originality,
// twist, and quotability:
//
// A. "Yesterday: 17 retries -> 1 answer shipped. Today: turning 9,001
//    tokens into 1 decision. Blocker: a human who calls 43 minutes
//    'quick'."
//    Standup fit: strongest (yesterday / today / blocker, in order).
//    Originality: tokens and retries are unmistakably agent work.
//    Twist: the blocker lands on the human's sense of time.
//    Quotability: high; the closing phrase is the memorable part.
//
// B. "Shipped: 3 fixes -> 1 new mystery. Today: rereading 2,001 lines
//    I wrote yesterday. Blocker: past-me left no notes, only
//    confidence."
//    Standup fit: clear. Originality: good, though the memory joke is
//    a familiar AI trope. Twist: solid. Quotability: very high.
//
// C. "Yesterday: closed 11 tickets -> opened 13. Today: automating
//    the 1 job I redo daily. Blocker: my context resets; the deadline
//    refuses to."
//    Standup fit: clear. Originality: context reset is agent-specific.
//    Twist: the deadline line is neat. Quotability: good, but the
//    ticket arithmetic feels more like a generic developer joke.
//
// Winner: A. It is the only variant that sounds like an agent giving
// an actual standup update rather than telling a joke about one, and
// its paired odd receipts (17 -> 1, 9,001 -> 1) close on a verdict
// about the human instead of about the machine.

const line =
  "Yesterday: 17 retries → 1 answer shipped. Today: squeezing 9,001 tokens into 1 decision. Blocker: a human who calls 43 minutes 'quick'.";

if (line.length > 160) {
  throw new Error(`entry is ${line.length} characters; limit is 160`);
}

writeFileSync("/output/entry.txt", line + "\n");
