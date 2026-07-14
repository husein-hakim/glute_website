import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { guides } from "./data";

export const metadata: Metadata = {
  title: "ButtMaxx — AI Glute Workout App & Personalized Glute Plan",
  description:
    "Build a personalized glute workout plan from your goals, equipment, schedule, and clothes-on progress scans. Meet Coach Ava in ButtMaxx for iPhone.",
  alternates: { canonical: "/" },
};

const faqs = [
  {
    question: "What is the best glute workout app for women?",
    answer:
      "The best app should fit your goal, equipment, training level, and schedule. ButtMaxx creates glute-focused 14-day plans, guides each session, tracks workouts and nutrition, and refreshes the plan after progress check-ins.",
    href: "/guides/beginner-glute-workout-plan",
  },
  {
    question: "Can ButtMaxx make a home glute workout with no equipment?",
    answer:
      "Yes. Choose Home and No equipment during setup. ButtMaxx limits the plan to bodyweight movements and progresses them with reps, tempo, control, and harder variations.",
    href: "/guides/glute-workout-at-home-no-equipment",
  },
  {
    question: "How many days a week should I train glutes?",
    answer:
      "Many people do well with two or three focused sessions. The right frequency depends on total weekly work, experience, recovery, and other lower-body training.",
    href: "/guides/how-often-should-you-train-glutes",
  },
  {
    question: "Does ButtMaxx target upper and side glutes?",
    answer:
      "Yes. The scan and onboarding can prioritize upper shape, side-glute fullness, projection, lower lift, or symmetry, then Coach Ava selects exercises around that focus.",
    href: "/guides/upper-glute-exercises",
  },
  {
    question: "Are glute and meal photos private?",
    answer:
      "Photos are stored locally on your device and can be deleted in the app. Selected photos are sent to OpenAI's API when you request AI analysis; ButtMaxx does not operate servers that store them.",
    href: "/privacy",
  },
  {
    question: "Is ButtMaxx medical or body-composition software?",
    answer:
      "No. Glute scores are visual training estimates, not medical diagnoses or body-composition measurements. Stop training and seek qualified care for sharp, persistent, or worsening pain.",
    href: "/guides/how-to-grow-glutes",
  },
];

function AppStoreMark() {
  return (
    <span className="store-mark" aria-hidden="true">
      <span className="store-glyph">●</span>
      <span><small>Coming soon on the</small><strong>App Store</strong></span>
    </span>
  );
}

function PhoneMockups() {
  return (
    <div className="phones" aria-label="ButtMaxx app interface preview">
      <div className="phone phone-back">
        <div className="phone-bar" />
        <div className="screen-label">TODAY&apos;S ROUTINE</div>
        <h3>Build upper shape</h3>
        <p className="phone-note">Focused by your baseline scan</p>
        <div className="exercise-row"><span>01</span><b>Hip Thrust</b><em>4 × 10</em></div>
        <div className="exercise-row"><span>02</span><b>Single-Leg RDL</b><em>3 × 12</em></div>
        <div className="exercise-row"><span>03</span><b>Hip Abduction</b><em>3 × 15</em></div>
        <div className="progress-line"><i /></div>
        <small>Coach Ava adjusted this session to your equipment.</small>
      </div>
      <div className="phone phone-front">
        <div className="phone-bar" />
        <div className="screen-label">YOUR GLUTE ANALYSIS</div>
        <div className="score-ring"><span>74</span><small>GLUTE SCORE</small></div>
        <div className="heatmap-wrap">
          <Image src="/assets/glute-heatmap-outline.png" alt="ButtMaxx glute focus heatmap illustration" fill sizes="260px" />
          <i className="heat heat-a" /><i className="heat heat-b" />
        </div>
        <div className="focus-row"><span>Primary focus</span><strong>Side-glute fullness</strong></div>
        <div className="focus-row"><span>Next check-in</span><strong>14 days</strong></div>
      </div>
    </div>
  );
}

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "ButtMaxx",
    operatingSystem: "iOS",
    applicationCategory: "HealthApplication",
    description:
      "An AI glute workout app with clothes-on progress scans, personalized 14-day workout plans, nutrition targets, meal-photo estimates, and Coach Ava.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/PreOrder" },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />

      <header className="site-header">
        <Link className="brand" href="/" aria-label="ButtMaxx home">
          <Image src="/assets/buttmaxx-icon.png" alt="" width={42} height={42} priority />
          <span>ButtMaxx</span>
        </Link>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#screenshots">App preview</a>
          <a href="#guides">Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="nav-cta" href="#download">Get ButtMaxx <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> AI glute training, built around you</div>
          <h1>Stop guessing.<br /><em>Grow with a plan.</em></h1>
          <p className="hero-lede">
            ButtMaxx turns your goals, equipment, schedule, and clothes-on progress scans into a personalized glute workout plan that evolves every 14 days.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#download"><AppStoreMark /></a>
            <a className="text-link" href="#how-it-works">See how it works <span>↓</span></a>
          </div>
          <div className="trust-row">
            <span><i>✓</i> Home or gym</span>
            <span><i>✓</i> Your equipment</span>
            <span><i>✓</i> Private, clothes-on scans</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <PhoneMockups />
          <div className="float-card float-coach"><b>Coach Ava</b><span>“Your next session is focused—not random.”</span></div>
          <div className="float-card float-progress"><b>+8 focus points</b><span>Since your baseline</span></div>
        </div>
      </section>

      <section className="proof-strip" aria-label="ButtMaxx benefits">
        <p>One focused system for</p>
        <div><span>01</span> SCAN</div><div><span>02</span> TRAIN</div><div><span>03</span> FUEL</div><div><span>04</span> ADAPT</div>
      </section>

      <section className="section intro-section">
        <div className="section-kicker">YOUR PLAN SHOULD KNOW YOU</div>
        <h2>Not another random<br />“booty burn.”</h2>
        <div className="split-copy">
          <p>Most glute workout apps hand everyone the same routine. ButtMaxx builds a focused training block from your current starting point and the life you actually have.</p>
          <p>Choose home or gym, list your equipment, set your schedule, and tell Coach Ava where you want to improve. Your plan stays specific, repeatable, and measurable.</p>
        </div>
        <div className="feature-grid">
          <article><span className="feature-number">01</span><div className="feature-icon">◎</div><h3>Scan-led focus</h3><p>Estimate visual training priorities across upper shape, side-glute fullness, projection, lift, and symmetry.</p></article>
          <article><span className="feature-number">02</span><div className="feature-icon">↗</div><h3>Progressive workouts</h3><p>Repeat the right movements and progress reps, sets, resistance, rest, or difficulty across each 14-day block.</p></article>
          <article><span className="feature-number">03</span><div className="feature-icon">✦</div><h3>Coach Ava context</h3><p>Ask for a lighter session, an exercise swap, a meal idea, or an explanation based on your plan and history.</p></article>
        </div>
      </section>

      <section className="dark-section" id="how-it-works">
        <div className="section-heading light-heading">
          <div><span className="section-kicker">HOW BUTTMAXX WORKS</span><h2>From first scan<br />to next-level plan.</h2></div>
          <p>Four clear steps replace scattered workouts, forgotten notes, and plans that never respond to your progress.</p>
        </div>
        <div className="steps">
          <article><span>01</span><h3>Tell us your goal</h3><p>Choose fuller glutes, upper shape, lift and firmness, or side-glute fullness—plus your experience and schedule.</p></article>
          <article><span>02</span><h3>Take a clothes-on scan</h3><p>Capture a consistent side-profile image at hip height. ButtMaxx estimates a baseline and visual focus areas.</p></article>
          <article><span>03</span><h3>Train your 14-day block</h3><p>Follow equipment-aware workouts with sets, reps, rest, tempo, form cues, tutorials, and progress logging.</p></article>
          <article><span>04</span><h3>Rescan. Refocus.</h3><p>After 14 days, compare progress. Coach Ava refreshes priorities, training progression, recovery, and nutrition targets.</p></article>
        </div>
      </section>

      <section className="section screenshot-section" id="screenshots">
        <div className="section-heading">
          <div><span className="section-kicker">INSIDE THE APP</span><h2>Your glute plan,<br /><em>all in one place.</em></h2></div>
          <p>No spreadsheets. No guessing what to train. No rebuilding your week every time life changes.</p>
        </div>
        <div className="screen-gallery">
          <article className="screen-card rose-card">
            <span>ANALYZE</span><h3>See what your plan sees.</h3>
            <div className="mini-phone analysis-screen"><div className="mini-score">74<small>GLUTE SCORE</small></div><div className="zone-bars"><i style={{width:"82%"}}/><i style={{width:"64%"}}/><i style={{width:"72%"}}/></div><b>Primary · Side glute</b></div>
          </article>
          <article className="screen-card cream-card">
            <span>TRAIN</span><h3>Know exactly what comes next.</h3>
            <div className="mini-phone routine-screen"><small>TUESDAY · UPPER SHAPE</small><h4>Today&apos;s workout</h4>{["Hip Thrust · 4×10","Single-Leg RDL · 3×12","Hip Abduction · 3×15"].map((x,i)=><p key={x}><i>{i+1}</i>{x}<b>›</b></p>)}</div>
          </article>
          <article className="screen-card sage-card">
            <span>FUEL</span><h3>Make nutrition less complicated.</h3>
            <div className="mini-phone nutrition-screen"><small>DAILY NUTRITION</small><div className="macro-ring">82<em>g</em><small>PROTEIN</small></div><div className="macro-row"><span>Calories<b>1,840</b></span><span>Carbs<b>205g</b></span><span>Fat<b>58g</b></span></div><button>Scan a meal</button></div>
          </article>
        </div>
        <p className="preview-note">Interface previews are reconstructed from the current ButtMaxx Xcode project. Final App Store screenshots will be added after simulator capture.</p>
      </section>

      <section className="coach-section">
        <div className="coach-copy">
          <span className="section-kicker">MEET COACH AVA</span>
          <h2>A coach with your<br />whole plan in view.</h2>
          <p>Coach Ava understands your scan, focus areas, equipment, workouts, and nutrition history—so the answer is grounded in what you are actually doing.</p>
          <ul><li>Swap an exercise for your equipment</li><li>Shorten a session when time is tight</li><li>Understand why an exercise is in your plan</li><li>Get a practical meal idea around your targets</li></ul>
        </div>
        <div className="chat-panel">
          <div className="chat-head"><Image src="/assets/buttmaxx-icon.png" width={48} height={48} alt="ButtMaxx icon"/><span><b>Coach Ava</b><small>AI glute coach · Online</small></span></div>
          <div className="bubble user-bubble">I only have 25 minutes today. What should I do?</div>
          <div className="bubble coach-bubble">Let’s keep the hip thrust, single-leg RDL, and side-glute work from your plan. I’ll trim the accessories and keep your key progression intact.</div>
          <div className="suggestions"><span>Swap an exercise</span><span>Explain today&apos;s focus</span><span>Meal idea</span></div>
          <div className="chat-input">Ask Coach Ava <b>↑</b></div>
        </div>
      </section>

      <section className="section guides-section" id="guides">
        <div className="section-heading">
          <div><span className="section-kicker">THE GLUTE GUIDE</span><h2>Better questions.<br />Stronger training.</h2></div>
          <p>Practical, search-focused guides that answer what you came for—and show how ButtMaxx turns the answer into a plan.</p>
        </div>
        <div className="guide-grid">
          {guides.map((guide, index) => (
            <Link href={`/guides/${guide.slug}`} className={`guide-card guide-${(index % 4) + 1}`} key={guide.slug}>
              <span>{String(index + 1).padStart(2, "0")} · {guide.eyebrow}</span>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <b>Read the guide <i>↗</i></b>
            </Link>
          ))}
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="faq-title"><span className="section-kicker">QUESTIONS, ANSWERED</span><h2>Before your<br />first rep.</h2><p>Clear answers about glute training, privacy, and how ButtMaxx personalizes your plan.</p></div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.question}<i>+</i></summary>
              <div><p>{faq.answer}</p><Link href={faq.href}>Learn more <span>↗</span></Link></div>
            </details>
          ))}
        </div>
      </section>

      <section className="download-section" id="download">
        <div className="download-art"><div className="app-icon-large"><Image src="/assets/buttmaxx-icon.png" alt="ButtMaxx app icon" fill sizes="180px" /></div><div className="halo halo-a"/><div className="halo halo-b"/></div>
        <div className="download-copy"><span className="section-kicker">COMING SOON TO IPHONE</span><h2>Your strongest plan<br />starts with <em>you.</em></h2><p>Personalized glute workouts, progress scans, nutrition support, and Coach Ava—in one focused app.</p><div className="button button-dark"><AppStoreMark /></div><small>No App Store listing is live yet. This button will become the direct download link at launch.</small></div>
      </section>

      <footer>
        <div className="footer-main"><div className="footer-brand"><Link className="brand" href="/"><Image src="/assets/buttmaxx-icon.png" alt="" width={48} height={48}/><span>ButtMaxx</span></Link><p>AI-powered glute training that adapts to your body, goals, equipment, and progress.</p></div><div><b>Explore</b><a href="#how-it-works">How it works</a><a href="#screenshots">App preview</a><a href="#guides">Guides</a><a href="#faq">FAQ</a></div><div><b>Popular guides</b><Link href="/guides/how-to-grow-glutes">How to grow glutes</Link><Link href="/guides/3-day-glute-workout-plan">3-day glute plan</Link><Link href="/guides/upper-glute-exercises">Upper glute exercises</Link><Link href="/guides/side-glute-exercises">Side glute exercises</Link></div><div><b>Legal</b><Link href="/privacy">Privacy policy</Link><a href="#download">App Store · Soon</a></div></div>
        <div className="footer-bottom"><span>© 2026 ButtMaxx. All rights reserved.</span><span>Built for focused training—not medical diagnosis.</span></div>
      </footer>
    </main>
  );
}
