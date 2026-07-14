import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideBySlug, guides } from "../../data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  return {
    title: `${guide.title} | ButtMaxx`,
    description: guide.description,
    keywords: [guide.primaryKeyword, "glute workout plan", "glute workout app", "ButtMaxx"],
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { title: guide.title, description: guide.description, type: "article" },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  const related = guides.filter((item) => item.slug !== guide.slug).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: "2026-07-14",
    dateModified: "2026-07-14",
    author: { "@type": "Organization", name: "ButtMaxx" },
    publisher: { "@type": "Organization", name: "ButtMaxx", logo: { "@type": "ImageObject", url: "https://buttmaxx.app/assets/buttmaxx-icon.png" } },
    mainEntityOfPage: `https://buttmaxx.app/guides/${guide.slug}`,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };

  return (
    <main className="guide-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <header className="site-header guide-header">
        <Link className="brand" href="/"><Image src="/assets/buttmaxx-icon.png" alt="" width={42} height={42}/><span>ButtMaxx</span></Link>
        <nav aria-label="Guide navigation"><Link href="/#how-it-works">How it works</Link><Link href="/#guides">All guides</Link><Link href="/privacy">Privacy</Link></nav>
        <Link className="nav-cta" href="/#download">Get ButtMaxx <span>↗</span></Link>
      </header>

      <article>
        <header className="article-hero">
          <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#guides">Guides</Link><span>/</span>{guide.primaryKeyword}</div>
          <div className="article-meta"><span>{guide.eyebrow}</span><span>{guide.readingTime}</span><span>Updated July 2026</span></div>
          <h1>{guide.title}</h1>
          <p>{guide.description}</p>
        </header>

        <div className="article-layout">
          <aside className="article-aside">
            <span>IN THIS GUIDE</span>
            {guide.sections.map((section, index) => <a href={`#section-${index + 1}`} key={section.heading}>{String(index + 1).padStart(2,"0")} {section.heading}</a>)}
            <a href="#use-buttmaxx">Use ButtMaxx</a><a href="#guide-faq">FAQ</a>
          </aside>
          <div className="article-body">
            <p className="article-intro">{guide.intro}</p>
            <section className="takeaway-box"><span>THE SHORT ANSWER</span><ul>{guide.takeaways.map((item) => <li key={item}>{item}</li>)}</ul></section>
            {guide.sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.heading}>
                <div className="article-section-label">{String(index + 1).padStart(2, "0")}</div>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              </section>
            ))}

            <section className="app-integration" id="use-buttmaxx">
              <div><span>TURN THE GUIDE INTO A PLAN</span><h2>How to use ButtMaxx for {guide.primaryKeyword}</h2><p>Reading gives you the principle. ButtMaxx turns it into a repeatable training block built around your starting point.</p></div>
              <ol>{guide.appSteps.map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}</ol>
              <Link className="button button-dark" href="/#download">Get ButtMaxx on iPhone <b>↗</b></Link>
            </section>

            <section id="guide-faq" className="article-faq"><span className="section-kicker">COMMON QUESTIONS</span><h2>{guide.primaryKeyword}: FAQ</h2>{guide.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<i>+</i></summary><p>{faq.answer}</p></details>)}</section>
            <div className="medical-note"><b>Training note</b><p>This guide is educational and is not medical advice. Stop and seek qualified care for sharp, persistent, or worsening pain.</p></div>
          </div>
        </div>
      </article>

      <section className="related-guides"><span className="section-kicker">KEEP LEARNING</span><h2>Build a better plan.</h2><div>{related.map((item) => <Link key={item.slug} href={`/guides/${item.slug}`}><span>{item.eyebrow}</span><h3>{item.title}</h3><b>Read guide ↗</b></Link>)}</div></section>
      <footer className="small-footer"><Link className="brand" href="/"><Image src="/assets/buttmaxx-icon.png" alt="" width={40} height={40}/><span>ButtMaxx</span></Link><p>© 2026 ButtMaxx · Educational content, not medical advice.</p><Link href="/privacy">Privacy policy</Link></footer>
    </main>
  );
}
