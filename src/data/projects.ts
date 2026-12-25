export type Tone = "blue" | "red" | "dark" | "plain";

export type Tag = {
  label: string;
  tone: Tone;
};

export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Section = {
  title: string;
  body: string[];
};

export type Project = {
  slug: string;
  title: string;
  heading: string;
  summary: string;
  intro: string;
  tags: Tag[];
  tech: string[];
  cta: string;
  card: { name: string; where: string; madeWith: string };
  image: Picture;
  hero?: Picture;
  facts: { label: string; value: string }[];
  video?: { src: string; poster: string; caption: string };
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: "jcb-ar-fault-finder",
    title: "JCB Fastrac AR Harness Analysis",
    heading: "Helping JCB engineers trace wiring with augmented reality",
    summary:
      "An augmented reality Android app that lays the Fastrac's wiring harness over the real machine, built by a team of 8 for JCB.",
    intro:
      "Point a phone at the Fastrac and the app tracks the machine, then draws its wiring harness in "+
      "place on top. Built by a team of 8 in one-week sprints for our industry sponsor, JCB.",
    tags: [
      { label: "Coursework", tone: "blue" },
      { label: "Best group project of the year", tone: "dark" },
    ],
    tech: ["Android", "Java", "Vuforia", "Figma", "JUnit"],
    cta: "Read more",
    card: { name: "JCB Fastrac", where: "Best group project, 2025", madeWith: "Java, Android, Vuforia" },
    image: {
      src: "/projects/jcb/card.jpg",
      alt: "A phone showing the wiring harness overlaid on a scale model of the JCB Fastrac",
      width: 1152,
      height: 720,
    },
    facts: [
      { label: "Role", value: "UI developer, app team" },
      { label: "Team", value: "8 students" },
      { label: "Year", value: "2024 – 2025" },
      { label: "Sponsor", value: "JCB" },
      { label: "Tools", value: "Android Studio, Java, Vuforia, Figma, JUnit" },
    ],
    video: {
      src: "/projects/jcb/demo.mp4",
      poster: "/projects/jcb/card.jpg",
      caption: "Our demo video, no sound. Left, a scale model of the Fastrac. Right, what the phone sees.",
    },
    sections: [
      {
        title: "The brief",
        body: [
          "JCB wanted an augmented reality tool for analysing the wiring harness on the Fastrac, their high-speed "+
          "tractor. The brief was open, which gave us a lot of creative room, and also made the first few weeks the hardest. Once we had a plan the project picked up speed.",
          "It wasn't in our top three at first. Then a teammate pointed out what made it special: building in AR, visiting JCB's "+
          "headquarters and working with the real machine. It won the team vote.",
        ],
      },
      {
        title: "What we built",
        body: [
          "The app tracks the machine through the phone camera and draws the harness where it really runs. Arrows step between the model targets across the tractor.",
          "A configuration panel switches between static and dynamic clipping, turns on wireframe rendering and recolours "+
          "the harness and the machine so the wiring always stands out. A first-run guide walks new users through every screen.",
        ],
      },
      {
        title: "My part",
        body: [
          "We split into an AR team and an app team. I was on the app side and built the whole user interface: designing every screen in Figma, "+
          "building them in Android Studio and writing JUnit tests for our activities.",
          "That covered the shared top and bottom navigation bars with sliding transitions between pages, the first-run user guide, "+
          "the AR configuration panel and a colour-coded alert popup that works anywhere in the app. I worked with the AR team to connect that popup to tracking, "+
          "so it warns users when the camera shakes too much or tracking is lost.",
        ],
      },
      {
        title: "How we worked",
        body: [
          "We worked to JCB's requirements in one-week Scrum sprints and documented each one for the final report. I "+
          "built each interface piece once and reused it across the app, and we wrote a software manual so the next developer can add screens, "+
          "alerts and settings without digging through the code.",
        ],
      },
      {
        title: "Listening to users",
        body: [
          "We surveyed JCB engineers, the people who would use the app, and changed it based on what they told us. The harness "+
          "colour options came from that feedback, to make the wiring easier to see for everyone.",
        ],
      },
      {
        title: "What I learned",
        body: [
          "I came in with very little coding experience and had never opened Android Studio, in a team of people who had been programming "+
          "for years. At first even small things meant research, but it got faster every week, and I learned more from this project than from any single module.",
          "I also learned to pick my battles: let the small things go, and keep pushing when something really matters.",
        ],
      },
      {
        title: "Result",
        body: [
          "Our team won best group project of the year, and JCB were impressed by the AR configuration panel I built, "+
          "which went beyond the brief. One thing we couldn't ship was searching for faults by error code, because a usable list of codes reached us too late in the project.",
        ],
      },
    ],
  },
  {
    slug: "quantum-threat-timeline",
    title: "Implications of Quantum Computing in Cryptographic Threat Timeline",
    heading: "Estimating when quantum computers could break today's encryption",
    summary:
      "My dissertation: a tool that estimates when RSA-2048 and ECC-256 could fall, so organisations "+
      "know their deadline for post-quantum encryption.",
    intro:
      "My final-year dissertation. I'm building a tool that combines Microsoft's Azure Quantum Resource Estimator with company roadmaps to estimate "+
      "when a quantum computer could break RSA-2048 and ECC-256, and turns that into a migration deadline organisations can plan around.",
    tags: [
      { label: "Coursework", tone: "blue" },
      { label: "In progress", tone: "plain" },
    ],
    tech: ["Python", "Azure Quantum Resource Estimator", "Jupyter"],
    cta: "Read more",
    card: { name: "Quantum deadline", where: "Dissertation, in progress", madeWith: "Python, Azure Quantum" },
    image: {
      src: "/projects/quantum/mosca.svg",
      alt: "Mosca's inequality, x plus y is greater than z: migration time plus data shelf life outlasting the "+
      "arrival of a quantum computer leaves data at risk",
      width: 1600,
      height: 1000,
    },
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Year", value: "2026 – 2027" },
      { label: "Status", value: "Research done, build next" },
      { label: "Field", value: "Quantum computing, cryptography" },
      { label: "Tools", value: "Python, Azure Quantum Resource Estimator, Jupyter" },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "Banking, messaging and website certificates all rely on RSA-2048 and ECC-256. A large, error-corrected " + 
          "quantum computer running Shor's algorithm would break both. Attackers are already collecting encrypted data to "+
          "decrypt later, so for secrets that must stay safe for years, the deadline to switch to post-quantum encryption may be closer than it looks.",
          "Switching isn't quick either. The UK's National Cyber Security Centre expects a large organisation could spend up to six years just planning and "+
          "migrating its most important systems, against a national goal of 2035.",
        ],
      },
      {
        title: "Why nobody agrees",
        body: [
          "In a 2026 survey of 26 leading experts, the chance of a quantum computer capable of breaking "+
          "encryption within 15 years was put at 51 to 70%. Companies are betting on different hardware: "+
          "Google and IBM build superconducting qubits, while Microsoft is betting on topological qubits and says its Majorana 2 chip brings a scalable machine forward to 2029.",
          "Critics, including a formal critique published in Nature, question whether Microsoft has shown a working topological qubit at all. That disagreement is exactly what "+
          "makes a single deadline so hard to set.",
        ],
      },
      {
        title: "The idea behind it",
        body: [
          "Mosca's inequality asks one question: will we be ready? If x + y > z, data encrypted today is already "+
          "at risk. x is how long the data must stay secret, y is how long migration takes, and z is how long until a capable quantum computer arrives.",
          "Organisations can work out x and y for themselves. My tool estimates z.",
        ],
      },
      {
        title: "What I'm building",
        body: [
          "A threat timeline calculator, that uses the Azure Quantum Resource Estimator to work out how many "+
          "physical qubits and how much time Shor's algorithm needs on each type of hardware. Then combines that with company roadmaps "+
          "and how well each company has kept to its past ones.",
          "It runs two scenarios: one where Microsoft's claims hold, and one where they don't and superconducting "+
          "machines lead the way. Users give their encryption type, key size, data shelf life and migration plan, and ask questions in plain "+
          "English through a natural language interface with a visualiser, so the answer makes sense to non-experts too.",
        ],
      },
      {
        title: "Progress so far",
        body: [
          "The research phase is done: a literature review covering Shor's algorithm, qubit types, error correction and the debate around Microsoft's chips, plus setting up and testing the estimator.",
          "One early test showed why the scenarios matter. On a sample algorithm, switching from a standard qubit model with a 1 in 1,000 error rate to Microsoft's Majorana model, at 1 in 1,000,000, cut "+
          "the physical qubits needed from 300 to 12. Building the calculator, the language interface and the visualiser comes next, with demo day in May 2027.",
        ],
      },
      {
        title: "What I've learned",
        body: [
          "I started with very little background in quantum physics, so I taught myself the basics from Feynman's lectures and Nielsen and Chuang, "+
          "and brushed up on the maths behind them. It took longer than I planned, but now I can explain Shor's algorithm and error correction in plain terms, which is the whole point of the tool.",
        ],
      },
    ],
  },
  {
    slug: "sustainability-first",
    title: "How sustainability should shape innovation, not halt it",
    heading: "How environmental sustainability should shape innovation rather than halt it",
    summary:
      "My view on environmental sustainability versus technological innovation, built on the story of CFCs and the conclusion our ethics group reached.",
    intro:
      "In Professional Ethics in Computing, our group debated whether environmental sustainability should take precedence "+
      "over technological innovation. I argued that it should. This is my view, and where the debate left it.",
    tags: [
      { label: "Coursework", tone: "blue" },
    ],
    tech: ["Research", "Ethics", "Critical thinking", "Debate"],
    cta: "Read more",
    card: { name: "Sustainability", where: "Computing ethics, 2026", madeWith: "Research and debate" },
    image: {
      src: "/projects/sustainability/card.svg",
      alt: "Timeline: CFC ozone warning in 1974, Montreal Protocol in 1987, bans by 1995. Thirteen years of growing use before the first limits.",
      width: 1600,
      height: 1000,
    },
    facts: [
      { label: "Module", value: "Professional Ethics in Computing" },
      { label: "Year", value: "2026" },
      { label: "My position", value: "Sustainability first" },
      { label: "Key case", value: "CFCs and the Montreal Protocol" },
      { label: "Format", value: "Group research and debate" },
    ],
    sections: [
      {
        title: "Where I stand",
        body: [
          "Life depends on the environment, and some damage can't be undone. That's why I believe sustainability should "+
          "come first. Not to stop innovation, but to set the boundaries it works inside.",
        ],
      },
      {
        title: "One of the cases I studied",
        body: [
          "CFCs were called a \"miracle compound\", used in air conditioners, aerosol sprays and fire retardants. In 1974, researchers warned they could "+
          "damage the ozone layer. Use kept growing anyway, with manufacturers putting profit ahead of the risk, until satellite data showed the ozone loss "+
          "and people started to worry about UV radiation and skin cancer.",
          "The Montreal Protocol limited production in 1987, and many countries had banned CFCs by 1995. Had use carried on, two-thirds of the ozone layer could have been gone by 2065. The worst was avoided, "+
          "but the 13 years between warning and action left damage that still hasn't recovered. Even a delay can do lasting harm.",
          "I looked at Volkswagen's dieselgate too, where software cheated emissions tests, but that was fraud rather than innovation, so CFCs made the stronger case.",
        ],
      },
      {
        title: "Limits don't stop progress",
        body: [
          "The CFC bans didn't end refrigeration. They pushed manufacturers to build alternatives. History has more examples: the US Clean Air Act set car pollution "+
          "targets no engine could meet yet, and the catalytic converter followed.",
          "Efficiency on its own isn't the answer either. When better steam engines made coal cheaper to use, Britain burned more of it, and "+
          "AI and Bitcoin have both become more efficient while using more power overall.",
        ],
      },
      {
        title: "What the other side taught me",
        body: [
          "The debate didn't completely change my mind, but it showed me the value of innovation. M-Pesa, mobile money sent by text, lifted around 194,000 Kenyan households out of extreme poverty. "+
          "Regulation isn't perfect either as some of the CFC substitutes still harmed the environment.",
          "Sustainability is also more than the environment. It has social and economic sides too, and limiting innovation too far could harm the economy people depend on.",
        ],
      },
      {
        title: "Where we landed",
        body: [
          "Although we never fully agreed, but we reached a shared conclusion. Sustainability should set the limits "+
          "innovation works within, and they should be set early, before harms are locked in, treating environmental targets like any other requirement. Within those limits, "+
          "regulation shouldn't get in the way of an idea growing into something great.",
        ],
      },
      {
        title: "What it means for me",
        body: [
          "As a future developer, I'll ask what my software costs beyond the code: how much energy it uses, and whether its hardware demands create e-waste.",
          "The module also showed me that a question can have more than one fair answer, even when it seems obvious. 'The environment comes first because life depends on it' felt simple when I started. By the end I could see it isn't that simple, not only because of the good innovation does, but because sustainability has an economic side too, and people's livelihoods depend on it.",
        ],
      },
    ],
  },
];

export const toneClasses: Record<Tone, string> = {
  blue: "bg-brand-blue/14 text-[#0a62a8]",
  red: "bg-brand-red/12 text-[#a51d28]",
  dark: "bg-ink text-white",
  plain: "bg-ink/6 text-body",
};
