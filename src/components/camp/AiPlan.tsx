/* Young AI Creators: 4 months, 16 weeks. Age rules checked on 20 December 2026: ChatGPT is 13+ with a
   parent's permission; Claude and Antigravity are 18+. So the teacher runs the tools on a shared screen. */
const IMG = "/assets/camp/game-night-1600.webp";

const MONTHS = [
  {
    tone: "a", title: "Storytelling with AI", make: "their first story, written with AI",
    weeks: ["What AI is, and why it makes things up", "Asking a clear question", "Characters and a plot", "Writing and improving the story"],
  },
  {
    tone: "b", title: "Image generation", make: "a picture book of their own story",
    weeks: ["Describing a picture so AI gets it right", "The same character in every picture", "Scenes, posters and a book cover", "The newest models, tested in class"],
  },
  {
    tone: "c", title: "Video generation", make: "a short AI film of their story",
    weeks: ["From story to script and shots", "Generating the video clips", "Voice, music and titles", "Honest credit, private details and deepfakes"],
  },
  {
    tone: "d", title: "Build with AI agents", make: "a working app or game, presented live",
    weeks: ["What an AI agent does in Antigravity", "Describe an app and read its plan", "Test it, find bugs, ask for fixes", "Final project and presentation"],
  },
];

export default function AiPlan() {
  return (
    <>
      <section className="at" id="tools" aria-labelledby="atTitle">
        <div className="container">
          <h2 id="atTitle">One idea. A story, a picture, a video, then an app.</h2>
          <ol className="ax">
            <li className="ax-story">
              <p className="ax-n">1</p>
              <h3>Storytelling</h3>
              <p className="ax-tool">with ChatGPT and Claude</p>
              <div className="ax-shot">
                <p className="ax-ask"><b>Your child</b>Write a story: Sheru Bhai has to keep the campfire burning for 12 nights.</p>
                <p className="ax-ai"><b>AI</b>Night 12. The fire was low, and something big was moving between the trees…</p>
                <p className="ax-ask"><b>Your child</b>Make the monster scared of Sheru Bhai instead.</p>
                <p className="ax-ai"><b>AI</b>The monster stepped out, saw Sheru Bhai’s sunglasses shining in the firelight, and ran straight back into the trees.</p>
              </div>
            </li>
            <li className="ax-image">
              <p className="ax-n">2</p>
              <h3>Image generation</h3>
              <p className="ax-tool">with ChatGPT and Gemini</p>
              <div className="ax-shot">
                <p className="ax-step">Your child describes the scene <span>→</span> AI draws it</p>
                <img src={IMG} width={1600} height={1000} alt="Example: Sheru Bhai by a campfire at night with a monster in the trees" loading="lazy" decoding="async" />
              </div>
            </li>
            <li className="ax-video">
              <p className="ax-n">3</p>
              <h3>Video generation</h3>
              <p className="ax-tool">with Gemini</p>
              <div className="ax-shot">
                <div className="ax-player is-real">
                  <video src="/assets/camp/ai-video-example.mp4" poster={IMG} width={1280} height={720} autoPlay muted loop playsInline preload="metadata" aria-label="Example: the campfire picture turned into a short AI video" />
                </div>
                <p className="ax-cap">Their picture comes alive, then they add voice and music.</p>
              </div>
            </li>
            <li className="ax-app">
              <p className="ax-n">4</p>
              <h3>Building an app</h3>
              <p className="ax-tool">with Antigravity</p>
              <div className="ax-shot">
                <p className="ax-step">Your child plans the app <span>→</span> AI agents build it</p>
                <div className="ax-phone" aria-hidden="true">
                  <p className="ax-q-top"><span>Question 3 of 5</span><span>Score 2</span></p>
                  <p className="ax-q">What did Sheru Bhai need to keep burning?</p>
                  <span className="ax-opt">A torch</span>
                  <span className="ax-opt is-right">The campfire ✓</span>
                  <span className="ax-opt">A candle</span>
                </div>
              </div>
            </li>
          </ol>
          <p className="ax-note">Examples made with AI, to show the kind of work your child does in class.</p>
          <p className="at-new"><b>And the newest ones.</b> AI changes every month, so week 8 is kept for the latest models.</p>
          <p className="at-safe">Some of these tools are for adults only. The teacher runs them on a shared screen, and the class decides what to ask, what to trust and what to change. Children do not need accounts.</p>
        </div>
      </section>
      <section className="am" id="curriculum" aria-labelledby="cpPlanTitle">
        <div className="container"><h2 id="cpPlanTitle">Four months: a story, its pictures, its film, then an app</h2></div>
        <ol>
          {MONTHS.map((m, i) => (
            <li key={m.title} className={`am-${m.tone}`}>
              <div className="container">
                <div className="am-head"><p>Month {i + 1}</p><h3>{m.title}</h3><p className="am-make">They make {m.make}.</p></div>
                <ul>{m.weeks.map((w, k) => <li key={w}><b>Week {i * 4 + k + 1}</b>{w}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
