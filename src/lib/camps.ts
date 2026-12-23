/* Page copy for Roblox Game Development, Young AI Creators and Python Programming. Fees, ages, class times and
   deadlines live in courses.ts; nothing here repeats them. */

export type CampId = "game-creator" | "python" | "young-ai-creators";

export interface CampContent {
  id: CampId;
  tone: "lava" | "mint" | "space";
  /** Hero headline: plain part, then the highlighted part. */
  title: [string, string];
  lead: string;
  card: string;
  needs: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const CAMPS: Record<CampId, CampContent> = {
  "game-creator": {
    id: "game-creator",
    tone: "lava",
    title: ["Build a complete", "Roblox game."],
    lead: "Levels, enemies, menus, sound and saved progress, all built and coded by your child.",
    card: "Six months in Roblox Studio, from an empty map to a complete game with levels, enemies, menus and saved progress.",
    needs: [
      { title: "A Windows or Mac computer", text: "Roblox Studio does not run on phones or tablets. Please check this before you pay." },
      { title: "Internet and a headset", text: "Classes are live, so your child can talk to the teacher during class." },
      { title: "A Roblox account", text: "It is free. A parent should set it up with the child’s real age and turn on parental controls." },
    ],
    faqs: [
      { q: "My child has never coded. Is that a problem?", a: "No. The course starts from zero: the first month is all building, and code starts in the second." },
      { q: "Will my child just be playing games?", a: "No. Class time goes into building, coding and testing. They play their own game to find what needs fixing." },
      { q: "What does a complete game mean here?", a: "A game with a title screen, several levels, a score, an enemy, sound, saved progress and phone controls. It has been tested, fixed and polished, and it is ready to publish." },
      { q: "Will the game be published on Roblox?", a: "That is the parent’s decision. The teacher gets the game ready. Roblox sets its own rules on age and account checks for publishing, and they can change. A private game can still be shared at home." },
      { q: "Which class times can we choose?", a: "Monday and Wednesday, 8:00 PM to 9:00 PM, or Saturday and Sunday, 5:00 PM to 6:00 PM, Pakistan time. If neither works for you, ask us on WhatsApp." },
      { q: "Do we pay for six months at once?", a: "You can choose. Pay each month, or pay once for all six months and get one month free." },
      { q: "Can we join from a phone?", a: "No. Roblox Studio needs a Windows or Mac computer." },
      { q: "Do we have to buy Robux?", a: "No. Nothing in this course needs Robux or any in-game purchase." },
    ],
  },
  python: {
    id: "python",
    tone: "space",
    title: ["Python", "Programming"],
    lead: "Your child learns Python, the programming language behind websites, apps, data and AI. They write real code from the first class, learn to solve problems step by step, and build programs and a game of their own.",
    card: "Four months of Python: variables, conditions, loops, lists and functions, drawing with code, then programs and a game of their own.",
    needs: [
      { title: "A Windows or Mac computer", text: "Code is typed and run on a computer or laptop. Phones and tablets will not work for this course." },
      { title: "Internet and a headset", text: "Classes are live, so your child can ask the teacher when their code does not run." },
      { title: "Typing and simple English", text: "Python is written in English words. Your child should be able to read simple instructions and type them." },
    ],
    faqs: [
      { q: "My child has never coded. Is that a problem?", a: "No. The course starts from the very first line of code. Children who have done Scratch will recognise loops and conditions, but Scratch is not required." },
      { q: "Why Python?", a: "It reads close to plain English, so children can focus on thinking like a programmer. It is one of the most widely used programming languages, in websites, apps, data and AI, so what they learn stays useful as they grow." },
      { q: "What will my child have built by the end?", a: "Working Python programs every month: a quiz, a guessing game, rock, paper, scissors, Hangman, drawings made with code, and a 2D game in the final month." },
      { q: "Which class time is it?", a: "Tuesday and Thursday, 6:30 PM to 7:30 PM, Pakistan time, from 12 January 2027. If this time does not work for you, ask us on WhatsApp." },
      { q: "Do we pay for four months at once?", a: "You can choose. Pay each month, or pay once for all four months and get one month free." },
      { q: "Do we need to buy any software?", a: "No. Python and the tools used in class are free." },
      { q: "Can we join from a phone or tablet?", a: "No. Your child needs a Windows or Mac computer or laptop." },
    ],
  },
  "young-ai-creators": {
    id: "young-ai-creators",
    tone: "mint",
    title: ["Stories, pictures", "and videos with AI."],
    lead: "Your child writes a story with AI, turns it into pictures, then into a short video, and finishes by building an app. Taught live with ChatGPT, Claude, Gemini and Antigravity.",
    card: "Four months: storytelling, image generation and video generation with AI, then a working app.",
    needs: [
      { title: "A computer or laptop", text: "Children follow along and build projects, which is hard to do on a phone." },
      { title: "Internet and a headset", text: "Classes are live, so your child can ask questions as they come up." },
      { title: "No AI account needed", text: "Some AI apps have an age limit. The teacher runs those on a shared screen, and children direct them together." },
    ],
    faqs: [
      { q: "Why should children learn AI?", a: "They will use it anyway. We teach them to learn and create with it, to check its answers, and not to copy homework from it." },
      { q: "Will AI do my child’s homework?", a: "No. Honest use is part of the course: children learn when AI can help them understand something and when the work has to be their own." },
      { q: "Will my child need a ChatGPT, Claude or Gemini account?", a: "No. ChatGPT is for ages 13 and up with a parent’s permission, and Claude and Antigravity are for adults. The teacher uses them on a shared screen and the class directs the work." },
      { q: "Do you teach the newest AI models?", a: "Yes. The tools change quickly, so week 8 is kept for the latest models at that time." },
      { q: "Is it safe?", a: "Safety is taught in class: no names, photos, phone numbers or school details go into an AI tool." },
      { q: "Does my child need to know coding?", a: "No. Being able to read, type and use a web browser is enough." },
    ],
  },
};
