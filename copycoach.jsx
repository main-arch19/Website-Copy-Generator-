import { useState, useEffect, useRef } from "react";

const STEPS = [
  {
    id: "brand",
    label: "01",
    title: "Your Brand",
    subtitle: "Tell us about your business",
    fields: [
      { key: "businessName", label: "Business Name", placeholder: "e.g. BraveBrand", type: "text" },
      { key: "industry", label: "Industry / Niche", placeholder: "e.g. Health & wellness coaching", type: "text" },
      { key: "offer", label: "What do you sell?", placeholder: "Describe your core offer in 1-2 sentences", type: "textarea" },
    ],
  },
  {
    id: "audience",
    label: "02",
    title: "Your Audience",
    subtitle: "Who are you trying to reach?",
    fields: [
      { key: "idealClient", label: "Ideal Client", placeholder: "e.g. Overwhelmed founders who need clarity", type: "text" },
      { key: "painPoints", label: "Their Biggest Pain Points", placeholder: "What keeps them up at night? List 2-3 frustrations.", type: "textarea" },
      { key: "desiredOutcome", label: "Dream Outcome", placeholder: "What transformation do they want?", type: "textarea" },
    ],
  },
  {
    id: "story",
    label: "03",
    title: "Your Story",
    subtitle: "What makes you different?",
    fields: [
      { key: "originStory", label: "Your Origin Story", placeholder: "Why did you start this? What moment changed everything?", type: "textarea" },
      { key: "uniqueMethod", label: "Your Unique Method / Framework", placeholder: "e.g. 'The 6 Decision Drivers Framework'", type: "text" },
      { key: "proofPoints", label: "Proof & Credibility", placeholder: "Results, testimonials, years of experience, credentials", type: "textarea" },
    ],
  },
  {
    id: "tone",
    label: "04",
    title: "Copy Settings",
    subtitle: "Fine-tune the output",
    fields: [
      {
        key: "pageType",
        label: "Page Type",
        type: "select",
        options: [
          "Landing Page (lead gen)",
          "Sales Page (long-form)",
          "Homepage Hero Section",
          "Waitlist / Coming Soon",
          "Full Website (multi-page)",
        ],
      },
      {
        key: "tone",
        label: "Voice & Tone",
        type: "select",
        options: ["Bold & Confident", "Warm & Conversational", "Premium & Refined", "Urgent & Direct"],
      },
      {
        key: "framework",
        label: "Copywriting Framework",
        type: "select",
        options: [
          "PAS (Problem → Agitate → Solution)",
          "AIDA (Attention → Interest → Desire → Action)",
          "StoryBrand (Guide → Problem → Plan → CTA)",
          "Before / After / Bridge",
        ],
      },
    ],
  },
];

const MOCK_OUTPUTS = {
  "Landing Page (lead gen)": {
    headline: "Stop Guessing. Start Growing.",
    subheadline: "The AI-powered system that turns your expertise into a client-attracting machine — without the content treadmill.",
    sections: [
      { type: "problem", title: "You're the best-kept secret in your industry", body: "You've got the skills, the results, and the passion. But your website looks like everyone else's. Your copy sounds like everyone else's. And your ideal clients? They're hiring someone louder — not better.\n\nYou don't have a talent problem. You have a visibility problem." },
      { type: "agitate", title: "Generic marketing is costing you clients", body: "Every day you blend in is a day your competitors win by default. Template websites. Recycled headlines. Copy that could belong to literally anyone in your niche.\n\nMeanwhile, the founders who are charging premium rates? They're not necessarily better than you. They just communicate their value with clarity and conviction." },
      { type: "solution", title: "Introducing a better way to build your brand", body: "We combine neuro-marketing principles with AI-powered tools to help you craft messaging that actually resonates. Not generic AI slop — real, research-backed copy that sounds like you and converts like crazy." },
      { type: "proof", title: "Built on real results", body: "Our framework has helped hundreds of founders go from invisible to fully booked. From scattered messaging to crystal-clear positioning. From DIY branding to premium perception." },
      { type: "cta", title: "Ready to stop blending in?", body: "Get your custom copy system built in one sitting. No coding. No freelancers. Just clear, converting messaging that attracts the right clients on autopilot.", buttonText: "Get Started Free →" },
    ],
  },
  "Sales Page (long-form)": {
    headline: "What If Your Website Actually Worked For You?",
    subheadline: "Discover the proven system that turns browsers into buyers — using copy grounded in psychology, not hype.",
    sections: [
      { type: "problem", title: "Let's be honest about what's not working", body: "You've tried the templates. You've stared at the blank page. You've hired writers who delivered content that sounds like it was written by someone who's never met you.\n\nThe result? A website that exists but doesn't convert. Social posts that get likes from peers but silence from prospects." },
      { type: "agitate", title: "The cost of invisible branding compounds daily", body: "Every month without clear, converting copy is revenue left on the table. It's the discovery call that never got booked. The premium client who chose your competitor because their messaging felt more polished.\n\nThis isn't about perfection. It's about clarity. And right now, your message is muddy." },
      { type: "story", title: "We built this because we lived it", body: "We were exactly where you are. Expert-level skills. Zero-level visibility. We tried every tool, hired every freelancer, and still ended up sounding generic.\n\nSo we built something different — a guided system that extracts your real story, your real differentiators, and turns them into copy that actually sounds like you." },
      { type: "solution", title: "Your complete conversion copy system", body: "CopyCoach walks you through a research-driven process: your audience's pain points, your origin story, your unique framework. Then it generates landing pages, sales pages, and email sequences grounded in proven copywriting frameworks like PAS, AIDA, and StoryBrand.\n\nNo more blank page. No more generic output. Just persuasive copy that converts." },
      { type: "proof", title: "The results speak for themselves", body: "456+ founders have used this system to build their digital home. Average conversion rate increase: 3.2x. Average time to complete: one sitting." },
      { type: "cta", title: "Your brand deserves better than templates", body: "Join the founders who stopped blending in and started attracting premium clients with messaging that actually resonates.", buttonText: "Start Building Your Copy →" },
    ],
  },
  "Homepage Hero Section": {
    headline: "Build a Brand People Can't Ignore",
    subheadline: "AI-powered copy that sounds like you, converts like crazy, and takes minutes — not months.",
    sections: [
      { type: "solution", title: "Your digital home, built in one sitting", body: "Stop wrestling with words. CopyCoach guides you through your story, your audience, and your unique value — then generates conversion-ready copy for every section of your site." },
      { type: "cta", title: "", body: "From blank page to branded copy in under 10 minutes.", buttonText: "Try CopyCoach Free →" },
    ],
  },
  "Waitlist / Coming Soon": {
    headline: "Something Brave Is Coming",
    subheadline: "An AI copywriting tool that doesn't write for you — it writes like you. Guided by your research, your story, and the psychology of persuasion.",
    sections: [
      { type: "solution", title: "Be first in line", body: "We're building the copy tool we wished existed — one that combines proven frameworks with your authentic voice. No templates. No generic output. Just clear, converting messaging built on real research." },
      { type: "cta", title: "", body: "Join the waitlist and get early access + founding member pricing.", buttonText: "Join the Waitlist →" },
    ],
  },
};

const WEBSITE_MOCK = {
  pages: [
    {
      pageName: "Home",
      icon: "🏠",
      headline: "Stop Blending In. Start Getting Booked.",
      subheadline: "We help mission-driven founders build brands people can't ignore — using psychology, storytelling, and AI-powered systems.",
      sections: [
        { type: "hero", title: "Hero Section", body: "You're exceptional at what you do. But online, you're invisible. We fix that.\n\nOur neuroscience-driven approach combines bold positioning with conversion systems that turn strangers into paying clients — on autopilot." },
        { type: "services", title: "What We Do", body: "Brand Strategy & Positioning — Clarify your message so the right people pay attention.\n\nConversion Copy Systems — Sales pages, landing pages, and email sequences that actually convert.\n\nAI-Powered Digital Homes — Full websites built in a single sitting with copy that sounds like you.\n\nContent & Visibility Engines — Repeatable systems that drive traffic without the content treadmill." },
        { type: "proof", title: "Trusted by Founders Who Refuse to Blend In", body: "456+ brands repositioned. 3.2x average conversion lift. Featured in leading industry publications. From invisible experts to fully booked practices — that's what happens when your messaging finally matches your expertise." },
        { type: "method", title: "The Six Decision Drivers", body: "Most agencies guess. We use neuroscience. Our proprietary framework maps the six psychological triggers that drive every buying decision — then bakes them directly into your brand messaging, website copy, and content strategy." },
        { type: "cta", title: "Ready to Build Something Brave?", body: "Book a free brand clarity call. In 30 minutes, we'll identify exactly what's holding your brand back — and map the fastest path to premium positioning.", buttonText: "Book Your Free Call →" },
      ],
    },
    {
      pageName: "About",
      icon: "✦",
      headline: "We Built This Because We Lived It",
      subheadline: "BraveBrand exists because we were tired of watching brilliant founders get overlooked by louder, lesser competitors.",
      sections: [
        { type: "origin", title: "The Origin Story", body: "We started where most of our clients start — with world-class skills and zero visibility. We'd built brands for other people, watched them scale, and wondered why we couldn't crack the code for ourselves.\n\nThe answer wasn't more content. It wasn't a better logo. It was clarity — the kind of deep, psychological clarity that makes someone stop scrolling and think: \"This is exactly what I need.\"\n\nSo we studied the science. Neuromarketing. Behavioral psychology. Decision architecture. We reverse-engineered why some brands magnetize attention while others fade into noise. Then we built a system around it." },
        { type: "mission", title: "Our Mission", body: "To help every mission-driven founder step into the spotlight they deserve. Not with hype. Not with manipulation. But with authentic positioning that's grounded in psychology and powered by modern technology.\n\nWe believe the best-kept secrets in every industry deserve to be found." },
        { type: "values", title: "What We Stand For", body: "Courage Over Comfort — We push past safe, generic messaging to find what's truly distinctive about your brand.\n\nSubstance Over Style — Beautiful design means nothing without copy that converts. We build both.\n\nSystems Over Hustle — One-off campaigns burn you out. We build engines that compound.\n\nTruth Over Trends — We don't chase algorithms. We build brands that endure." },
        { type: "team", title: "The Team", body: "Founded by a brand strategist and neuromarketing specialist with over a decade of experience building brands in the health, wellness, and coaching space. Supported by a lean team of copywriters, designers, and AI systems architects who share one obsession: making invisible experts impossible to ignore." },
      ],
    },
    {
      pageName: "Services",
      icon: "⚡",
      headline: "Everything You Need to Go From Invisible to Fully Booked",
      subheadline: "Three pillars. One integrated system. Zero guesswork.",
      sections: [
        { type: "service-1", title: "Pillar 1: Brand Strategy & Positioning", body: "Before we write a single word, we dig deep. We map your audience's pain points, decode their decision drivers, and carve out a market position that's distinctly yours.\n\nWhat's included:\n— Ideal client research & psychographic mapping\n— Competitive positioning audit\n— Brand voice & messaging framework\n— Six Decision Drivers analysis\n\nOutcome: Crystal-clear positioning that attracts the right clients and repels the wrong ones." },
        { type: "service-2", title: "Pillar 2: Conversion Copy & Content", body: "Words that work. We write every piece of copy your brand needs — guided by proven frameworks like PAS, AIDA, and StoryBrand — so your messaging converts visitors into clients.\n\nWhat's included:\n— Homepage, About, and Services page copy\n— Sales page & landing page copy\n— Email welcome sequences & nurture campaigns\n— Social media content pillars & scripts\n\nOutcome: A complete copy system that sells while you sleep." },
        { type: "service-3", title: "Pillar 3: AI-Powered Digital Home", body: "Your website isn't a brochure — it's your digital home. We build yours in a single sitting using AI-powered design and conversion architecture.\n\nWhat's included:\n— Full website design & build (no code required)\n— CRM integration & lead capture\n— SEO-optimized page structure\n— Motion design & cinematic video backgrounds\n\nOutcome: A premium digital presence that attracts, nurtures, and converts — on autopilot." },
        { type: "pricing", title: "Investment", body: "Starter Package — Brand clarity session + homepage copy. Perfect for founders just getting started. From $2,500.\n\nGrowth Package — Full brand strategy + website copy + email sequences. The complete conversion system. From $5,000.\n\nPremium Package — Everything in Growth + AI website build + content engine setup. The full Digital Home experience. From $10,000." },
        { type: "cta", title: "Not Sure Which Is Right For You?", body: "Book a free 30-minute clarity call and we'll map the best path forward for your brand.", buttonText: "Book a Clarity Call →" },
      ],
    },
    {
      pageName: "Case Studies",
      icon: "📊",
      headline: "From Invisible to Fully Booked",
      subheadline: "Real brands. Real transformations. Real revenue.",
      sections: [
        { type: "case-study", title: "Case Study: The Wellness Coach", body: "The Challenge: A certified health coach with 12 years of experience and zero online presence. Generic website. No clear offer. Competing on price against less qualified competitors.\n\nThe Solution: Complete brand repositioning using the Six Decision Drivers framework. New website copy, sales page, and automated email sequence — all built in one week.\n\nThe Results:\n— 340% increase in website enquiries within 60 days\n— Raised prices by 40% with zero client pushback\n— Fully booked within 90 days of launch\n— Now charging premium rates with a waitlist" },
        { type: "case-study", title: "Case Study: The Business Consultant", body: "The Challenge: A seasoned consultant who'd built a reputation through referrals but had no digital funnel. Every new client required a personal introduction.\n\nThe Solution: Digital Home build with conversion-optimized copy, lead magnet funnel, and automated nurture sequence.\n\nThe Results:\n— First organic lead within 72 hours of launch\n— 28 qualified leads in first month\n— Closed $47K in new revenue from digital funnel alone\n— Now generates 60% of new business online" },
        { type: "case-study", title: "Case Study: The Fitness Brand", body: "The Challenge: A boutique fitness studio competing against franchises with bigger budgets. Great product, invisible brand.\n\nThe Solution: Brand voice overhaul + StoryBrand-framework website copy + social content system.\n\nThe Results:\n— Instagram following grew 4x in 3 months\n— Class bookings up 85%\n— Customer acquisition cost dropped by 60%\n— Named \"Best Studio\" in local awards within 6 months" },
        { type: "cta", title: "Your Transformation Is Next", body: "Every case study started with a single conversation. Let's start yours.", buttonText: "Start Your Brand Transformation →" },
      ],
    },
    {
      pageName: "Blog",
      icon: "📝",
      headline: "The Brave Brand Journal",
      subheadline: "Strategies, tactics, and frameworks for building a brand that moves people.",
      sections: [
        { type: "post-preview", title: "Why Static Websites Are Dead (And What to Build Instead)", body: "Static websites smell like AI slop. If you want to charge premium rates, you need motion, conversion copy, and systems thinking baked into every pixel. Here's the exact workflow for building websites that actually make money..." },
        { type: "post-preview", title: "The Six Decision Drivers: Why People Really Buy", body: "Most marketing targets logic. But 95% of purchasing decisions happen subconsciously. This post breaks down the six psychological drivers behind every buying decision — and how to embed them in your brand messaging..." },
        { type: "post-preview", title: "How to Write a Sales Page That Converts (Without Being Salesy)", body: "The best sales pages don't feel like sales pages. They feel like conversations. Here's the framework we use to write sales copy that converts at 3x industry average — while sounding authentically you..." },
        { type: "post-preview", title: "AI Tools for Brand Building: What Actually Works in 2026", body: "We've tested every AI tool on the market. Most are glorified autocomplete. A handful are genuinely transformative. This is our unfiltered breakdown of the tools we use daily and the ones we've abandoned..." },
        { type: "newsletter", title: "Get the Weekly Brave Letter", body: "One email per week. No fluff. Just actionable branding strategies and AI workflows that help you attract premium clients with less effort.", buttonText: "Subscribe Free →" },
      ],
    },
    {
      pageName: "Contact",
      icon: "💬",
      headline: "Let's Build Something Brave Together",
      subheadline: "Whether you're starting from scratch or ready for a rebrand, the first step is a conversation.",
      sections: [
        { type: "how-it-works", title: "How It Works", body: "Step 1: Book a free 30-minute clarity call. We'll learn about your brand, your audience, and your goals.\n\nStep 2: We'll send you a custom strategy brief within 48 hours — outlining exactly what your brand needs and what it will cost.\n\nStep 3: If we're a fit, we get to work. Most projects kick off within one week of approval." },
        { type: "contact-details", title: "Get In Touch", body: "Email: hello@yourbrand.com\nBooking: calendly.com/yourbrand/clarity-call\nCommunity: skool.com/yourbrand\nSocial: @yourbrand on Instagram & LinkedIn" },
        { type: "faq", title: "Quick Answers", body: "How long does a typical project take? — Most Brand Strategy + Copy projects are delivered in 2-3 weeks. Digital Home builds take 1-2 weeks.\n\nDo I need to know what I want? — Absolutely not. That's what the clarity call is for. We'll figure it out together.\n\nDo you work with businesses outside health & wellness? — Yes. Our framework is industry-agnostic. If you're a mission-driven founder, we can help.\n\nWhat if I already have a website? — Perfect. We often rework existing sites with new copy and positioning rather than starting from scratch." },
        { type: "cta", title: "Your Brand's Best Chapter Starts Here", body: "No pressure. No pitch deck. Just an honest conversation about where you are and where you want to go.", buttonText: "Book Your Free Clarity Call →" },
      ],
    },
  ],
};

// ─── COMPONENTS ───

function ProgressBar({ current, total }) {
  return (
    <div style={{ display: "flex", gap: 6, marginBottom: 32 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= current ? "#111" : "#e0e0e0", transition: "background 0.4s ease" }} />
      ))}
    </div>
  );
}

function TypewriterText({ text, speed = 12 }) {
  const [displayed, setDisplayed] = useState("");
  const idx = useRef(0);
  useEffect(() => {
    setDisplayed("");
    idx.current = 0;
    const interval = setInterval(() => {
      if (idx.current < text.length) {
        setDisplayed(text.slice(0, idx.current + 1));
        idx.current++;
      } else clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return <>{displayed}</>;
}

function FadeIn({ children, delay = 0, style = {} }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.5s ease, transform 0.5s ease", ...style }}>
      {children}
    </div>
  );
}

function PageTabs({ pages, activeIndex, onSelect }) {
  return (
    <div style={styles.pageTabs}>
      {pages.map((page, i) => (
        <button
          key={page.pageName}
          onClick={() => onSelect(i)}
          style={{
            ...styles.pageTab,
            background: i === activeIndex ? "#111" : "#fff",
            color: i === activeIndex ? "#fff" : "#555",
            borderColor: i === activeIndex ? "#111" : "#e0e0e0",
          }}
        >
          <span style={{ marginRight: 5 }}>{page.icon}</span>
          {page.pageName}
        </button>
      ))}
    </div>
  );
}

function PageContent({ page, onCopySection }) {
  return (
    <div key={page.pageName}>
      <FadeIn delay={50}>
        <div style={styles.heroCard}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <p style={styles.heroLabel}>{page.pageName.toUpperCase()} PAGE</p>
            <button style={{ ...styles.copySmallBtn, color: "rgba(255,255,255,0.5)", borderColor: "rgba(255,255,255,0.2)" }} onClick={() => onCopySection(`${page.headline}\n${page.subheadline}`)}>
              Copy ↗
            </button>
          </div>
          <h1 style={styles.heroHeadline}>
            <TypewriterText text={page.headline} speed={25} />
          </h1>
          <p style={styles.heroSub}>{page.subheadline}</p>
        </div>
      </FadeIn>
      {page.sections.map((section, i) => (
        <FadeIn key={i} delay={200 + i * 100}>
          <div style={styles.sectionCard}>
            <div style={styles.sectionTop}>
              <span style={styles.sectionType}>{section.type.toUpperCase()}</span>
              <button style={styles.copySmallBtn} onClick={() => onCopySection(`${section.title}\n\n${section.body}`)}>
                Copy ↗
              </button>
            </div>
            {section.title && <h3 style={styles.sectionTitle}>{section.title}</h3>}
            <p style={styles.sectionBody}>{section.body}</p>
            {section.buttonText && <div style={styles.mockCta}>{section.buttonText}</div>}
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

// ─── MAIN APP ───

export default function CopyCoach() {
  const [screen, setScreen] = useState("welcome");
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [generatedCopy, setGeneratedCopy] = useState(null);
  const [websitePages, setWebsitePages] = useState(null);
  const [activePageIdx, setActivePageIdx] = useState(0);
  const [copyNotice, setCopyNotice] = useState("");

  const isWebsite = formData.pageType === "Full Website (multi-page)";

  const updateField = (key, value) => setFormData((prev) => ({ ...prev, [key]: value }));

  const canProceed = () => {
    const step = STEPS[currentStep];
    return step.fields.every((f) => formData[f.key]?.trim());
  };

  const handleGenerate = () => {
    setScreen("generating");
    const delay = isWebsite ? 4500 : 3000;
    setTimeout(() => {
      if (isWebsite) {
        setWebsitePages(WEBSITE_MOCK.pages);
        setActivePageIdx(0);
        setGeneratedCopy(null);
      } else {
        const pageType = formData.pageType || "Landing Page (lead gen)";
        const mock = MOCK_OUTPUTS[pageType] || MOCK_OUTPUTS["Landing Page (lead gen)"];
        setGeneratedCopy({ ...mock, brandName: formData.businessName || "Your Brand", sections: mock.sections.map((s) => ({ ...s })) });
        setWebsitePages(null);
      }
      setScreen("result");
    }, delay);
  };

  const flash = (msg) => {
    setCopyNotice(msg);
    setTimeout(() => setCopyNotice(""), 1500);
  };

  const handleCopySection = (text) => navigator.clipboard.writeText(text).then(() => flash("Copied!"));

  const handleCopyPage = (page) => {
    const full = [`# ${page.headline}`, page.subheadline, "", ...page.sections.map((s) => `## ${s.title}\n${s.body}${s.buttonText ? `\n\n[${s.buttonText}]` : ""}`)].join("\n\n");
    navigator.clipboard.writeText(full).then(() => flash(`${page.pageName} page copied!`));
  };

  const handleCopyAll = () => {
    if (websitePages) {
      const full = websitePages
        .map((p) => [`\n${"=".repeat(40)}\n${p.pageName.toUpperCase()} PAGE\n${"=".repeat(40)}`, `# ${p.headline}`, p.subheadline, "", ...p.sections.map((s) => `## ${s.title}\n${s.body}${s.buttonText ? `\n\n[${s.buttonText}]` : ""}`)].join("\n\n"))
        .join("\n\n");
      navigator.clipboard.writeText(full).then(() => flash("All 6 pages copied!"));
    } else if (generatedCopy) {
      const full = [`# ${generatedCopy.headline}`, generatedCopy.subheadline, "", ...generatedCopy.sections.map((s) => `## ${s.title}\n${s.body}${s.buttonText ? `\n\n[${s.buttonText}]` : ""}`)].join("\n\n");
      navigator.clipboard.writeText(full).then(() => flash("All copy copied!"));
    }
  };

  const handleStartOver = () => {
    setScreen("welcome");
    setCurrentStep(0);
    setFormData({});
    setGeneratedCopy(null);
    setWebsitePages(null);
    setActivePageIdx(0);
  };

  // ─── WELCOME ───
  if (screen === "welcome") {
    return (
      <div style={styles.container}>
        <div style={styles.welcomeInner}>
          <FadeIn><div style={styles.logoMark}>C</div></FadeIn>
          <FadeIn delay={150}><h1 style={styles.welcomeTitle}>CopyCoach</h1></FadeIn>
          <FadeIn delay={300}>
            <p style={styles.welcomeSub}>AI-powered copywriting guided by your research and authentic story. No templates. No generic output. Just copy that converts.</p>
          </FadeIn>
          <FadeIn delay={500}>
            <button style={styles.primaryBtn} onClick={() => setScreen("steps")}>Start Writing Copy →</button>
          </FadeIn>
          <FadeIn delay={650}>
            <p style={styles.welcomeFootnote}>Landing pages · Sales pages · Full websites · Conversion copy</p>
          </FadeIn>
        </div>
      </div>
    );
  }

  // ─── STEPS ───
  if (screen === "steps") {
    const step = STEPS[currentStep];
    return (
      <div style={styles.container}>
        <div style={styles.stepContainer}>
          <div style={styles.stepHeader}>
            <button style={styles.ghostBtn} onClick={currentStep === 0 ? handleStartOver : () => setCurrentStep((s) => s - 1)}>
              ← {currentStep === 0 ? "Home" : "Back"}
            </button>
            <span style={styles.stepCount}>Step {currentStep + 1} of {STEPS.length}</span>
          </div>
          <ProgressBar current={currentStep} total={STEPS.length} />
          <FadeIn key={step.id}>
            <p style={styles.stepLabel}>{step.label}</p>
            <h2 style={styles.stepTitle}>{step.title}</h2>
            <p style={styles.stepSubtitle}>{step.subtitle}</p>
            <div style={styles.fieldsWrap}>
              {step.fields.map((field) => (
                <div key={field.key} style={styles.fieldGroup}>
                  <label style={styles.fieldLabel}>{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea style={styles.textarea} placeholder={field.placeholder} value={formData[field.key] || ""} onChange={(e) => updateField(field.key, e.target.value)} rows={3} />
                  ) : field.type === "select" ? (
                    <select style={styles.select} value={formData[field.key] || ""} onChange={(e) => updateField(field.key, e.target.value)}>
                      <option value="">Choose one...</option>
                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input style={styles.input} type="text" placeholder={field.placeholder} value={formData[field.key] || ""} onChange={(e) => updateField(field.key, e.target.value)} />
                  )}
                </div>
              ))}
            </div>
          </FadeIn>
          <div style={styles.stepFooter}>
            {currentStep < STEPS.length - 1 ? (
              <button style={{ ...styles.primaryBtn, opacity: canProceed() ? 1 : 0.4, pointerEvents: canProceed() ? "auto" : "none" }} onClick={() => setCurrentStep((s) => s + 1)}>
                Continue →
              </button>
            ) : (
              <button style={{ ...styles.generateBtn, opacity: canProceed() ? 1 : 0.4, pointerEvents: canProceed() ? "auto" : "none" }} onClick={handleGenerate}>
                ✦ {isWebsite ? "Generate Full Website Copy" : "Generate My Copy"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── GENERATING ───
  if (screen === "generating") {
    return (
      <div style={styles.container}>
        <div style={styles.generatingInner}>
          <div style={styles.spinner} />
          <FadeIn delay={200}><h2 style={styles.genTitle}>{isWebsite ? "Building your full website copy..." : "Crafting your copy..."}</h2></FadeIn>
          <FadeIn delay={600}><p style={styles.genSub}>Analyzing your brand story, audience pain points, and unique framework...</p></FadeIn>
          <FadeIn delay={1400}><p style={styles.genSub}>Applying {formData.framework || "PAS"} framework...</p></FadeIn>
          {isWebsite ? (
            <>
              <FadeIn delay={2200}><p style={styles.genSub}>Writing Home, About, and Services pages...</p></FadeIn>
              <FadeIn delay={3000}><p style={styles.genSub}>Writing Case Studies, Blog, and Contact pages...</p></FadeIn>
              <FadeIn delay={3800}><p style={styles.genSub}>Polishing {formData.tone || "Bold & Confident"} voice across all 6 pages...</p></FadeIn>
            </>
          ) : (
            <FadeIn delay={2200}><p style={styles.genSub}>Generating conversion copy with {formData.tone || "Bold & Confident"} voice...</p></FadeIn>
          )}
        </div>
      </div>
    );
  }

  // ─── RESULT ───
  if (screen === "result") {
    const isMultiPage = !!websitePages;
    return (
      <div style={styles.container}>
        <div style={styles.resultContainer}>
          {/* Header */}
          <div style={styles.resultHeader}>
            <div>
              <h2 style={styles.resultTitle}>{isMultiPage ? "Your Website Copy is Ready" : "Your Copy is Ready"}</h2>
              <p style={styles.resultSub}>
                {formData.businessName || "Your Brand"} · {formData.pageType || "Landing Page"} · {formData.tone || "Bold & Confident"}
                {isMultiPage && ` · ${websitePages.length} pages`}
              </p>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {isMultiPage && (
                <button style={styles.outlineBtn} onClick={() => handleCopyPage(websitePages[activePageIdx])}>
                  Copy This Page
                </button>
              )}
              <button style={styles.outlineBtn} onClick={handleCopyAll}>
                {isMultiPage ? "Copy All Pages" : "Copy All"}
              </button>
              <button style={styles.outlineBtn} onClick={handleStartOver}>
                Start Over
              </button>
            </div>
          </div>

          {copyNotice && <div style={styles.copyToast}>{copyNotice}</div>}

          {/* Website: Page Tabs */}
          {isMultiPage && (
            <FadeIn delay={50}>
              <PageTabs pages={websitePages} activeIndex={activePageIdx} onSelect={(i) => setActivePageIdx(i)} />
            </FadeIn>
          )}

          {/* Content */}
          {isMultiPage ? (
            <PageContent key={activePageIdx} page={websitePages[activePageIdx]} onCopySection={handleCopySection} />
          ) : generatedCopy ? (
            <>
              <FadeIn delay={100}>
                <div style={styles.heroCard}>
                  <p style={styles.heroLabel}>HEADLINE</p>
                  <h1 style={styles.heroHeadline}><TypewriterText text={generatedCopy.headline} speed={30} /></h1>
                  <p style={styles.heroSub}>{generatedCopy.subheadline}</p>
                  <button style={styles.copySmallBtn} onClick={() => handleCopySection(`${generatedCopy.headline}\n${generatedCopy.subheadline}`)}>Copy ↗</button>
                </div>
              </FadeIn>
              {generatedCopy.sections.map((section, i) => (
                <FadeIn key={i} delay={300 + i * 150}>
                  <div style={styles.sectionCard}>
                    <div style={styles.sectionTop}>
                      <span style={styles.sectionType}>{section.type.toUpperCase()}</span>
                      <button style={styles.copySmallBtn} onClick={() => handleCopySection(`${section.title}\n\n${section.body}`)}>Copy ↗</button>
                    </div>
                    {section.title && <h3 style={styles.sectionTitle}>{section.title}</h3>}
                    <p style={styles.sectionBody}>{section.body}</p>
                    {section.buttonText && <div style={styles.mockCta}>{section.buttonText}</div>}
                  </div>
                </FadeIn>
              ))}
            </>
          ) : null}

          {/* Page navigation arrows for website */}
          {isMultiPage && (
            <FadeIn delay={400}>
              <div style={styles.pageNav}>
                <button
                  style={{ ...styles.pageNavBtn, opacity: activePageIdx > 0 ? 1 : 0.3, pointerEvents: activePageIdx > 0 ? "auto" : "none" }}
                  onClick={() => setActivePageIdx((i) => i - 1)}
                >
                  ← {activePageIdx > 0 ? websitePages[activePageIdx - 1].pageName : ""}
                </button>
                <span style={styles.pageNavCount}>{activePageIdx + 1} / {websitePages.length}</span>
                <button
                  style={{ ...styles.pageNavBtn, opacity: activePageIdx < websitePages.length - 1 ? 1 : 0.3, pointerEvents: activePageIdx < websitePages.length - 1 ? "auto" : "none" }}
                  onClick={() => setActivePageIdx((i) => i + 1)}
                >
                  {activePageIdx < websitePages.length - 1 ? websitePages[activePageIdx + 1].pageName : ""} →
                </button>
              </div>
            </FadeIn>
          )}

          <FadeIn delay={800}>
            <div style={styles.bottomBar}>
              <button style={styles.primaryBtn} onClick={handleStartOver}>✦ Generate Another</button>
              <p style={styles.bottomNote}>Mock output · Connect to Claude API for personalized, AI-generated copy</p>
            </div>
          </FadeIn>
        </div>
      </div>
    );
  }

  return null;
}

// ─── STYLES ───
const styles = {
  container: { minHeight: "100vh", background: "#FAFAF8", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", color: "#111", display: "flex", justifyContent: "center" },

  welcomeInner: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "60px 24px", maxWidth: 520 },
  logoMark: { width: 56, height: 56, borderRadius: 14, background: "#111", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 24 },
  welcomeTitle: { fontSize: 42, fontWeight: 700, letterSpacing: "-0.03em", margin: "0 0 16px", lineHeight: 1.1 },
  welcomeSub: { fontSize: 17, lineHeight: 1.6, color: "#555", margin: "0 0 36px", maxWidth: 420 },
  welcomeFootnote: { fontSize: 13, color: "#999", marginTop: 20, letterSpacing: "0.04em" },

  primaryBtn: { background: "#111", color: "#fff", border: "none", padding: "14px 32px", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", letterSpacing: "-0.01em" },
  generateBtn: { background: "linear-gradient(135deg, #111 0%, #333 100%)", color: "#fff", border: "none", padding: "16px 36px", borderRadius: 10, fontSize: 16, fontWeight: 600, cursor: "pointer", width: "100%" },
  ghostBtn: { background: "none", border: "none", color: "#888", fontSize: 14, cursor: "pointer", padding: "4px 0" },
  outlineBtn: { background: "#fff", border: "1px solid #ddd", color: "#333", padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" },
  copySmallBtn: { background: "none", border: "1px solid #e0e0e0", color: "#888", padding: "4px 10px", borderRadius: 6, fontSize: 12, cursor: "pointer", flexShrink: 0 },

  stepContainer: { width: "100%", maxWidth: 560, padding: "40px 24px" },
  stepHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  stepCount: { fontSize: 13, color: "#999", letterSpacing: "0.02em" },
  stepLabel: { fontSize: 13, fontWeight: 600, color: "#bbb", letterSpacing: "0.08em", margin: "0 0 6px" },
  stepTitle: { fontSize: 30, fontWeight: 700, letterSpacing: "-0.03em", margin: "0 0 6px", lineHeight: 1.15 },
  stepSubtitle: { fontSize: 15, color: "#777", margin: "0 0 32px" },
  fieldsWrap: { display: "flex", flexDirection: "column", gap: 20 },
  fieldGroup: { display: "flex", flexDirection: "column", gap: 6 },
  fieldLabel: { fontSize: 13, fontWeight: 600, color: "#333", letterSpacing: "0.01em" },
  input: { border: "1px solid #e0e0e0", borderRadius: 8, padding: "12px 14px", fontSize: 15, fontFamily: "inherit", color: "#111", background: "#fff", outline: "none" },
  textarea: { border: "1px solid #e0e0e0", borderRadius: 8, padding: "12px 14px", fontSize: 15, fontFamily: "inherit", color: "#111", background: "#fff", outline: "none", resize: "vertical" },
  select: { border: "1px solid #e0e0e0", borderRadius: 8, padding: "12px 14px", fontSize: 15, fontFamily: "inherit", color: "#111", background: "#fff", outline: "none", cursor: "pointer", appearance: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23999' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center" },
  stepFooter: { marginTop: 36 },

  generatingInner: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 24px", maxWidth: 440 },
  spinner: { width: 40, height: 40, border: "3px solid #eee", borderTopColor: "#111", borderRadius: "50%", animation: "spin 0.8s linear infinite", marginBottom: 28 },
  genTitle: { fontSize: 22, fontWeight: 700, margin: "0 0 16px", letterSpacing: "-0.02em" },
  genSub: { fontSize: 14, color: "#888", margin: "0 0 8px" },

  resultContainer: { width: "100%", maxWidth: 680, padding: "40px 24px 80px" },
  resultHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 },
  resultTitle: { fontSize: 24, fontWeight: 700, margin: 0, letterSpacing: "-0.02em" },
  resultSub: { fontSize: 13, color: "#999", margin: "4px 0 0" },
  copyToast: { position: "fixed", top: 20, right: 20, background: "#111", color: "#fff", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 500, zIndex: 100 },

  heroCard: { background: "#111", color: "#fff", borderRadius: 14, padding: "36px 28px", marginBottom: 16, position: "relative" },
  heroLabel: { fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", color: "rgba(255,255,255,0.4)", margin: "0 0 12px" },
  heroHeadline: { fontSize: 30, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.03em", margin: "0 0 12px" },
  heroSub: { fontSize: 15, lineHeight: 1.5, color: "rgba(255,255,255,0.65)", margin: 0 },

  sectionCard: { background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "24px", marginBottom: 12 },
  sectionTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionType: { fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", color: "#bbb", background: "#f5f5f3", padding: "3px 8px", borderRadius: 4 },
  sectionTitle: { fontSize: 20, fontWeight: 700, margin: "0 0 10px", letterSpacing: "-0.02em", lineHeight: 1.25 },
  sectionBody: { fontSize: 15, lineHeight: 1.7, color: "#444", margin: 0, whiteSpace: "pre-line" },
  mockCta: { marginTop: 18, display: "inline-block", background: "#111", color: "#fff", padding: "12px 24px", borderRadius: 8, fontSize: 14, fontWeight: 600 },

  pageTabs: { display: "flex", gap: 6, marginBottom: 20, overflowX: "auto", paddingBottom: 4, flexWrap: "wrap" },
  pageTab: { border: "1px solid #e0e0e0", borderRadius: 8, padding: "8px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s ease", whiteSpace: "nowrap", flexShrink: 0 },

  pageNav: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20, padding: "16px 0", borderTop: "1px solid #eee" },
  pageNavBtn: { background: "none", border: "none", color: "#555", fontSize: 14, fontWeight: 500, cursor: "pointer", padding: "6px 0" },
  pageNavCount: { fontSize: 13, color: "#bbb", fontWeight: 500 },

  bottomBar: { textAlign: "center", marginTop: 32, paddingTop: 32, borderTop: "1px solid #eee" },
  bottomNote: { fontSize: 12, color: "#bbb", marginTop: 12 },
};

if (typeof document !== "undefined") {
  const el = document.createElement("style");
  el.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
    @keyframes spin { to { transform: rotate(360deg); } }
    input:focus, textarea:focus, select:focus { border-color: #111 !important; box-shadow: 0 0 0 3px rgba(0,0,0,0.06); }
    button:hover { transform: translateY(-1px); }
    ::placeholder { color: #bbb; }
    ::-webkit-scrollbar { height: 4px; }
    ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }
  `;
  document.head.appendChild(el);
}
