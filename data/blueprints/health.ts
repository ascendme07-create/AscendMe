import type { Blueprint } from "./types";

/**
 * The Health & Wellness Blueprint — fully authored (Edition 1).
 *
 * Sustainable routines for movement, nutrition, sleep, and wellbeing.
 * 90 days. Three modules. Built on what actually changes the body: small,
 * repeatable systems that survive a busy life — not heroic streaks that
 * collapse by week three.
 *
 * Tone: same intelligent peer as Wealth. We trust the reader and never
 * promise quick fixes or list invented success stories.
 */
export const healthBlueprint: Blueprint = {
  id: "health",
  title: "Health & Wellness Blueprint",
  status: "available",
  tagline: "Strengthen your body and mind — through systems, not willpower.",
  promise:
    "In 90 days you have a movement habit you didn't have to force, a way of eating that doesn't require a spreadsheet, a sleep you trust, and a quiet mind more often than not. Built to last past day 90.",
  modules: [
    {
      id: "h-m1",
      title: "Module 1 — Move, Consistently",
      outcome:
        "You move a little most days without negotiating with yourself first — the habit runs whether or not you feel motivated.",
      lessons: [
        {
          id: "h1-l1",
          title: "The Day You Don't Want To",
          summary:
            "Motivation is a fair-weather friend. The habit that survives is the one that needs less of it.",
          sections: [
            {
              heading: "Why motivation fails the body",
              body: "The body doesn't respond to how you felt about working out — it responds to what you actually did, repeatedly. So the entire design problem isn't 'how do I get motivated', it's 'how do I build the version of this that needs minimal motivation'. Lower the bar until it's embarrassing to skip.",
            },
            {
              heading: "The two-minute rule",
              body: "A habit that starts in under two minutes gets done. Don't aim for a 45-minute session — aim to put on your shoes and step outside. Once you're there, you'll usually keep going, and on the days you don't, you still did the habit. The streak never breaks because the floor is the floor.",
            },
          ],
          exercise:
            "Pick the one movement you're most likely to actually do — walk, bodyweight, a class you like. Set a daily two-minute version of it. Do not exceed two minutes for the first week. The aim is to make missing it feel strange, not to impress yourself.",
        },
        {
          id: "h1-l2",
          title: "Engine Over Aesthetics",
          summary:
            "Strength training isn't vanity. It's the single best lever most adults skip for a long, capable life.",
          sections: [
            {
              heading: "What actually degrades with age",
              body: "It's not fat or wrinkles — it's muscle and bone. Resistance training is the rare intervention with overwhelming evidence for keeping the body functional decades out. You don't need a gym, a program, or a mirror. You need a load and the discipline to pick it up twice a week.",
            },
            {
              heading: "The minimum that works",
              body: "Two sessions a week, compound movements, progressive load. Squat, hinge, push, pull, carry. That's the whole vocabulary. Forty minutes each. The body responds to what you can repeat for years, not to the session you bragged about once.",
            },
          ],
          exercise:
            "Choose two days this week, ninety minutes apart from sleep. For each, write a 30-minute strength routine using only your bodyweight or whatever load you own. The barrier to entry is the entire game — make yours so low you can't talk yourself out of it.",
        },
        {
          id: "h1-l3",
          title: "The Invisible Athlete",
          summary:
            "Most of your movement is the rest of your day, not the workout. We fix the bigger half.",
          sections: [
            {
              heading: "The workout that doesn't matter",
              body: "A 45-minute session cannot undo 12 hours mostly seated. The lever that moves the body more than any program is how much of your day is spent upright, walking, fidgeting, standing. This is the part of fitness nobody sells — because nobody can package it.",
            },
            {
              heading: "Building a moving day",
              body: "Walk one call a day instead of sitting. Park further once. Stand for one task you usually sit for. None of these is heroic; together they more than double your non-exercise movement, which is where the health returns actually live.",
            },
          ],
          exercise:
            "Identify one daily seated activity you can convert to standing or walking — a meeting, a phone call, a commute segment. Convert it this week. Don't add a workout. Subtract a chair.",
        },
      ],
    },
    {
      id: "h-m2",
      title: "Module 2 — Fuel and Recover",
      outcome:
        "You eat in a way that needs no app, and you sleep in a way you no longer dread.",
      lessons: [
        {
          id: "h2-l1",
          title: "Eating Without a Spreadsheet",
          summary:
            "Diet math fails the moment life gets loud. We build a default that doesn't.",
          sections: [
            {
              heading: "The system that survives a Friday",
              body: "Any eating approach that requires tracking every gram survives until the first social dinner. The durable version is a default plate — protein, a fist of carbs, vegetables filling what's left — and permission to enjoy the rest. Defaults carry you when willpower can't.",
            },
            {
              heading: "Protein is the silent variable",
              body: "Most people don't overeat calories so much as under-eat protein and reach for what's around to compensate. Building every meal around a protein source first quietly fixes an enormous amount — energy, fullness, and the body composition you didn't think you were chasing.",
            },
          ],
          exercise:
            "For the next seven breakfasts and lunches, choose the protein first, then add the rest. Don't count anything. Just sequence the plate. Report nothing — notice the energy in week two.",
        },
        {
          id: "h2-l2",
          title: "The Recovery You're Skipping",
          summary:
            "You don't get stronger from the work. You get stronger from the recovery around it.",
          sections: [
            {
              heading: "Where adaptation actually happens",
              body: "Training is the stimulus; the body rebuilds in the hours after. That means sleep, food, and stress are not side notes — they're three quarters of the result. People train hard and recover randomly and conclude they 'can't get fit'. They can. They're just drowning the signal in noise.",
            },
            {
              heading: "Sundays are not weakness",
              body: "A weekly easy day, a nightly wind-down, and a real full rest day each week aren't laziness — they're the load-bearing wall under everything else we'll build. The person who rests well progresses; the one who doesn't plateaus and can't see why.",
            },
          ],
          exercise:
            "Schedule one true rest day this week — no training, no 'active recovery that's really training'. And build a 30-minute shutdown ritual before bed. Recovery is something you decide, not something you hope for.",
        },
        {
          id: "h2-l3",
          title: "Sleep as a Skill",
          summary:
            "Sleep isn't what happens when you stop. It's something you get good at.",
          sections: [
            {
              heading: "Why 'get more sleep' rarely works",
              body: "Telling a bad sleeper to sleep more is like telling a bad diver to dive deeper — the problem isn't the target, it's the approach. Good sleep is built in the hours before it, with light, temperature, and caffeine timed correctly across the day.",
            },
            {
              heading: "Three levers, one truth",
              body: "Morning light within an hour of waking sets the clock that fires sleep 16 hours later. The room colder than you think (around 18°C) signals the body to drop into deep. And caffeine has a half-life that steals from sleep ten hours after you finish it — so the cup at 3pm owns the 11pm you can't understand.",
            },
          ],
          exercise:
            "This week, change exactly two things: get outside for five minutes of daylight within an hour of waking, and move your last caffeine to before midday. Touch nothing else. Watch the night change.",
        },
      ],
    },
    {
      id: "h-m3",
      title: "Module 3 — A Mind You Trust",
      outcome:
        "You have a baseline inner condition that runs without you micromanaging it — calmer, clearer, more often.",
      lessons: [
        {
          id: "h3-l1",
          title: "Stillness as Infrastructure",
          summary:
            "Meditation isn't a vibe. It's sit-ups for the attention system your day depends on.",
          sections: [
            {
              heading: "The skill underneath every other skill",
              body: "Attention is the substrate of every project in this Blueprint. The strength of it quietly governs whether you finish what you start. A few minutes a day of not chasing the next thought isn't spiritual window-dressing — it's the most practical training in here.",
            },
            {
              heading: "The smallest credible dose",
              body: "Five minutes, eyes on a fixed point, count breaths to ten and restart. The restarts are the rep. You're not failing at it when your mind wanders — the noticing and returning IS the practice. Lower the bar until you can't talk yourself out of it.",
            },
          ],
          exercise:
            "Set a recurring five-minute block at the same time daily — anchor it to something you already do, like the kettle. Five minutes, one point, restarts counted. That's the entire prescription.",
        },
        {
          id: "h3-l2",
          title: "Naming the Weather",
          summary:
            "Feelings aren't facts, but unexamined ones run the day. We name them.",
          sections: [
            {
              heading: "Emotion as data",
              body: "An unnamed emotion behaves like a steering failure — you find yourself somewhere and don't know how. The act of putting a one-word label on it ('anxious', 'restless', 'underwhelmed') reliably reduces its grip. You stop being run by it and start receiving information from it.",
            },
            {
              heading: "The brief inventory",
              body: "Twice a day, name what's present, with no story attached. Not 'I feel bad because...' — just 'frustrated'. You're not analyzing. You're reading the gauge. Over weeks you'll notice patterns that no amount of thinking surfaced before.",
            },
          ],
          exercise:
            "Add two thirty-second emotion-naming moments to your day — one at midday, one at night. One word, no explanation. Do it on the kettle block from the last lesson. Compound the routine.",
        },
        {
          id: "h3-l3",
          title: "The Life Under the Plan",
          summary:
            "Day 90 is not a peak you climb to and leave. It's the new set of defaults you now live in.",
          sections: [
            {
              heading: "What you've actually built",
              body: "After 90 days you don't have a 'health kick'. You have a moving body, a steady plate, sleep that deepens, and a calmer inner condition — all running mostly on autopilot. The win isn't intensity. It's that none of this requires your will anymore.",
            },
            {
              heading: "Watch the right gauge",
              body: "Three signals, once a month: whether the habit happened without your effort, whether sleep is deepening, and whether your baseline mood is steadier. If those three are turning, the rest is noise. You don't need a sharper program. You need to let the one you've built keep working.",
            },
          ],
          exercise:
            "Write your three signals on the same card as your Wealth metrics, if you're running both. Check them monthly, not daily. The whole point of the system you've built is that you stop checking so often — and trust it.",
        },
      ],
    },
  ],
};
