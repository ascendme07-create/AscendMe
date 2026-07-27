import type { Blueprint } from "./types";

/**
 * The Wealth Blueprint — fully authored (Edition 1).
 *
 * Practical systems for budgeting, saving, investing, and income growth.
 * 90 days. Three modules. Each ends with a real exercise — the member
 * doesn't "read" this; they do it.
 *
 * Tone: intelligent peer, not guru. We respect the reader's agency and
 * never invent testimonials, results, or anecdotes.
 */
export const wealthBlueprint: Blueprint = {
  id: "wealth",
  title: "Wealth Blueprint",
  status: "available",
  tagline: "Build financial confidence — without the noise.",
  promise:
    "In 90 days you have a living budget, an automated saving habit $1 deep, an investment position you understand, and at least one new income stream in flight. Not theory. Reality.",
  modules: [
    {
      id: "w-m1",
      title: "Module 1 — Know Your Numbers",
      outcome:
        "You can state your exact monthly income, fixed costs, and discretionary spend — and you have a budget that runs without you.",
      lessons: [
        {
          id: "w1-l1",
          title: "The Audit You've Been Avoiding",
          summary:
            "You can't build a system on numbers you haven't faced. Here we count everything once — and only once.",
          sections: [
            {
              heading: "Why the audit matters",
              body: "Most money leaks aren't from bad decisions — they're from no decision. Subscriptions you forgot, a card you stopped using, a paycheque that evaporates. The audit ends that. We're not judging past-you; we're building the only floor that matters: knowing what is actually true today.",
            },
            {
              heading: "How to do it",
              body: "Pull the last 90 days of transactions across every account. Tag each into one of three buckets: Fixed (costs that recur and you can't avoid), Discretionary (optional, recurring or one-off), and Income. Don't optimize yet — classify. The goal of this lesson is a single number: your average monthly discretionary spend.",
            },
            {
              heading: "What 'enough' looks like",
              body: "If your fixed costs are under 55% of net income you have room to build. Between 55% and 75% you're normal but fragile. Above 75% the first 30 days of this Blueprint are not optional — they're triage. Either way, you now know, which is the entire advantage.",
            },
          ],
          exercise:
            "List every account that touches your money — including the old one. Set one 60-minute calendar block this week titled 'Audit'. During it, do nothing but pull the 90-day export from each. Don't categorize yet. Just get the data into one place.",
        },
        {
          id: "w1-l2",
          title: "The Three-Bucket Budget",
          summary:
            "A budget that survives life is one that doesn't ask you to make decisions every day. We build that.",
          sections: [
            {
              heading: "The problem with most budgets",
              body: "Spreadsheets fail because they're manual. The kind of budget that lasts is the kind that happens whether or not you're paying attention. The three-bucket budget automates the decision so you only ever make the fun ones.",
            },
            {
              heading: "Fixed, Future, Free",
              body: "Split net income into three accounts: Fixed (rent, bills, committed costs — paid automatically), Future (saving + investing — leaves before you see it), and Free (spend it how you want, no tracking). The magic is the Freedom bucket is guilt-free precisely because Future already left the room.",
            },
            {
              heading: "Setting the percentages",
              body: "Start with what's true, not with what's ideal. If Fixed is 70% today, set Future to 5% and Free to 25%. Raise Future by 1% every 90 days. The compound effect of a habit you never break beats a perfect plan you abandon in week two.",
            },
          ],
          exercise:
            "Open a second account (takes ten minutes online). Rename your main account checking, the new one future. Set an automatic transfer for your chosen Future % on the day after payday. Make it $1 if you must — the amount matters less than the automation existing at all.",
        },
        {
          id: "w1-l3",
          title: "The Emotional Ledger",
          summary:
            "Money is mostly feelings. We name them so they stop running the show from the back seat.",
          sections: [
            {
              heading: "Money is emotion, then math",
              body: "Every financial failure worth examining has an emotion underneath it: boredom, status, fear, comfort. The ledger surfaces patterns, not figures. You'll see what you spent the moments you felt low, high, anxious, celebratory — and that's the moment the system gets easier, because you're no longer fighting yourself blind.",
            },
            {
              heading: "Running it once",
              body: "Pick the five largest discretionary purchases from your audit. Beside each, write the one-word emotion present when you bought it. You'll likely see two or three recurring. That's your trigger. Knowing the trigger is most of the cure.",
            },
          ],
          exercise:
            "On a single page, write the five biggest non-essential buys of the last 90 days and the feeling attached to each. Don't fix anything. Just write. Awareness is the intervention this week.",
        },
      ],
    },
    {
      id: "w-m2",
      title: "Module 2 — Pay Yourself Before Anyone Else",
      outcome:
        "You have a working emergency floor, an automated saving habit, and a cleared first debt — the three foundations every later move rests on.",
      lessons: [
        {
          id: "w2-l1",
          title: "The Emergency Floor",
          summary:
            "Not a fund to feel virtuous about. A floor so the next surprise doesn't undo six months of progress.",
          sections: [
            {
              heading: "What it's actually for",
              body: "The point isn't reaching some impressive number. The point is that the next car repair or job gap doesn't put the months of work you've done at risk. A floor you can reach in 60 days beats a goal you never start.",
            },
            {
              heading: "The first milestone",
              body: "One month of Fixed costs. That's it for stage one. Anything beyond that is a later conversation. The first month of buffer is the single highest-leverage financial move most people never make — because they're waiting to hit a 'real' fund that they'll realistically never reach on the first try.",
            },
          ],
          exercise:
            "Calculate one month of Fixed costs. Divide by 12. That's the additional automatic transfer to add to your Future bucket this week. It's smaller than you fear, and that's exactly why it'll actually happen.",
        },
        {
          id: "w2-l2",
          title: "Debt on Your Terms",
          summary:
            "Debt isn't a moral failing and it isn't fate. It's a line item — and you put it in order.",
          sections: [
            {
              heading: "Highest cost, smallest balance — the truth",
              body: "Mathematically, paying the highest-interest debt first costs the least. Psychologically, clearing the smallest balance first creates momentum. The honest answer for a 90-day Blueprint is the second one — you need a win the system can see — then you pivot to highest interest once momentum is real.",
            },
            {
              heading: "The cascade",
              body: "List every debt, its balance, and its rate. Pay minimums on all. Put every spare dollar against the smallest balance until it's gone, then roll that dollar amount onto the next. You're not paying extra money — you're concentrating fire.",
            },
          ],
          exercise:
            "Write every debt on one page with balance and interest rate. Circle the smallest balance. That's your first target sheet — everything else gets minimums only until the circled one reads zero.",
        },
        {
          id: "w2-l3",
          title: "The Habit That Builds Itself",
          summary:
            "Saving isn't willpower. It's a system where the money's already gone before your hands find it.",
          sections: [
            {
              heading: "Why 'try to save more' keeps failing",
              body: "Saving from what's left never works — there's never anything left. Saving from what arrives works, because it doesn't require you to choose against your future self at the moment of temptation. The transfer is the system; the system is what survives Wednesday-you.",
            },
            {
              heading: "Ratchet, never reset",
              body: "The only rule that matters: transfer amounts only ever go up, never down. You start at $1 so the automation lives. You raise by 1% each quarter. Over a year you're saving a genuinely different share of income — and you never once sat down and 'tried harder'.",
            },
          ],
          exercise:
            "Check your Future-bucket automation from Module 1 is live. If it isn't, that's today's only task. If it is, bump it by the amount you'd spend on one coffee this week. Symbolic, real, done.",
        },
      ],
    },
    {
      id: "w-m3",
      title: "Module 3 — Make It Grow",
      outcome:
        "You hold a single investment position you can explain to a ten-year-old, and you've opened one new income path that didn't exist 90 days ago.",
      lessons: [
        {
          id: "w3-l1",
          title: "One Position, Understood",
          summary:
            "Investing isn't twelve products. It's one boring decision, repeated by a machine, until it's a fortune.",
          sections: [
            {
              heading: "The decision that does 90% of the work",
              body: "For most people, 90% of investing return is decided by one variable: how much you saved and put in early. What you bought is a distant second. That's why this Blueprint stops at one position. Mastery beats spread when you're starting — you learn by going deep on the one thing.",
            },
            {
              heading: "The position we name",
              body: "A globally diversified index fund — low cost, broadly held, automatic. You're not betting; you're owning a slice of the productive world and getting out of the way. Set a monthly purchase, never look at the price, and let decades do the work you'd otherwise agonize over.",
            },
            {
              heading: "What you do not do",
              body: "You do not pick stocks on a tip, and you do not stop buying because the news is frightening. The point of the system is to remove you from decisions you're not equipped to win by guessing.",
            },
          ],
          exercise:
            "Open one brokerage account with auto-invest into a broad global index fund. Set a monthly amount equal to your current Future-bucket automation. If it duplicates the saving, redirect half the Future bucket to investment instead of cash. The goal is one live position this month.",
        },
        {
          id: "w3-l2",
          title: "Raise the Ceiling",
          summary:
            "You can only cut so much. You can raise income indefinitely. Here we start the second lever.",
          sections: [
            {
              heading: "Why the cut-only plan caps out",
              body: "Optimization has a floor. Income has none. A 10% raise is worth more than a year of perfect frugality. So the second half of the Blueprint opens the income side — because no budget can substitute for a raise you haven't asked for.",
            },
            {
              heading: "Three paths, pick one",
              body: "Negotiate the current role (the fastest, most people skip it entirely), add a second skill to the same job (a raise disguised as value), or build a small external income (the path with no ceiling but the slowest start). Pick one. Doing all three means doing none.",
            },
          ],
          exercise:
            "Book a conversation with the person who can change your pay — or commit to the first concrete step of the external idea that's been in your head for months. One calendar invite, this week, to the actual human or the actual page.",
        },
        {
          id: "w3-l3",
          title: "The Compound Discipline",
          summary:
            "Day 90 isn't the end. It's the pattern you've now built continuing without your effort.",
          sections: [
            {
              heading: "What you actually own now",
              body: "After 90 days you don't have a 'plan'. You have automation. The budget runs, the floor grows, the position buys itself, the income lever is in motion. Your job from here is maintenance, not heroics — and maintenance, quietly, is how wealth is actually made.",
            },
            {
              heading: "The metrics that matter",
              body: "Month by month, watch only three: your emergency floor (rising), your debt (falling), and your invested position (growing). If all three are turning the right way, ignore everything else — the news, the neighbor, the noise. The system is working.",
            },
          ],
          exercise:
            "Write your three metrics on a card. Put the card where you'll see it monthly. Next quarter, raise every automation by 1%. That's the whole job from here — and it's enough.",
        },
      ],
    },
  ],
};
