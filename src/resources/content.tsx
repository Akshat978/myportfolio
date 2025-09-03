import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Akshat",
  lastName: "Sharma",
  name: `Akshat Sharma`,
  role: "AI/ML Researcher • Lead AI Developer",
  avatar: "/images/avatar.jpg",
  email: "akshat.vhs@gmail.com",
  location: "America/Regina", // IANA time zone
  languages: ["English", "Hindi"],
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Occasional updates on AI, ML, and research</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Akshat978",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/akshat-sharma18",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as an ${person.role}`,
  headline: <>AI • Federated Learning • LLMs • Clinical AI</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Clinical AI Assistant</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured project
        </Text>
      </Row>
    ),
    href: "/work/clinical-ai-assistant",
  },
  subline: (
    <>
      I'm Akshat, a computer science MSc student and Lead AI Developer at Polymath Global.
      I design privacy-first AI systems, multi-agent platforms, and federated learning
      frameworks. My work spans clinical AI assistants, telecom anomaly detection,
      and pragmatic ML deployments.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Akshat Sharma is an AI/ML researcher focused on large language models,
        federated and continual learning, and privacy-first AI deployments.
        He has built clinical assistants with local inference, designed
        multi-agent systems for enterprise AI with long-term memory, and
        published research in IEEE conferences. Currently pursuing an MSc
        at the University of Regina.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Polymath Global",
        timeframe: "2025 – Present",
        role: "Lead AI Developer",
        achievements: [
          <>Leading development of a multi-agent AI system for Polymath Cloud with long-term memory retention, enabling collaborative enterprise AI workflows.</>,
          <>Built an offline clinical assistant for doctors with local LLM inference and retrieval using FastAPI.</>,
          // <>Developed a FastAPI backend with streaming responses and a React/Streamlit interface.</>,
          // <>Added voice transcription, appointment-history context, and structured SOAP note generation.</>,
          // <>Improved responsiveness with quantized models, caching, and strict token management.</>,
          // <>Created document ingestion with Apache Tika + OCR, smarter chunking, and reranking.</>,
          <>Containerized services with Docker for reproducible deployments.</>,
          // <>Leading development of a multi-agent AI system for Polymath Cloud with long-term memory retention, enabling collaborative enterprise AI workflows.</>,
        ],
        images: [],
      },
      {
        company: "Ericsson Global R&D",
        timeframe: "2022 – 2023",
        role: "Research Intern",
        achievements: [
          <>Designed a thresholding method for KPI anomaly detection in telecom data.</>,
          <>Reduced noisy alerts while preserving true issues, built data pipelines, and evaluation scripts.</>,
        ],
        images: [],
      },
      {
        company: "Mitacs Globalink",
        timeframe: "2022",
        role: "Research Intern",
        achievements: [
          <>Implemented federated learning on CIFAR-10 and Alzheimer’s dataset.</>,
          <>Compared FedAvg with continual-learning add-ons (EWC, LwF), documented ablations and scaling directions.</>,
        ],
        images: [],
      },
      {
        company: "Samsung PRISM",
        timeframe: "2021 – 2022",
        role: "Research Intern",
        achievements: [
          <>Prototyped monocular depth estimation optimized for mobile devices.</>,
          <>Explored model size/accuracy trade-offs for constrained hardware, earned Certificate of Excellence.</>,
        ],
        images: [],
      },
      {
        company: "A*STAR Singapore",
        timeframe: "2020 – 2021",
        role: "Undergraduate Researcher",
        achievements: [
          <>Studied continual learning (EWC, LwF) and the stability-plasticity trade-off.</>,
          <>Supported experiment design and analysis for dynamic data environments.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "University of Regina",
        description: (
          <>
            M.Sc. in Computer Science (2023–2025). Thesis: Continual Federated Learning with
            Generative Models for long-horizon adaptation.
          </>
        ),
      },
      {
        name: "Vellore Institute of Technology (VIT), Chennai",
        description: <>B.Tech in Computer Science (AI & ML), 2019–2023.</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "AI/ML",
        description: (
          <>LLMs & Retrieval, Federated & Continual Learning, Quantization, NLP, CV, Model Safety.</>
        ),
        tags: [
          { name: "Python", icon: "python" },
          { name: "PyTorch", icon: "pytorch" },
          { name: "HuggingFace", icon: "huggingface" },
        ],
        images: [],
      },
      {
        title: "Data & Infra",
        description: <>PostgreSQL + pgvector, Redis, Docker, RunPod, Apache Tika, Tesseract.</>,
        tags: [
          { name: "PostgreSQL", icon: "postgres" },
          { name: "Docker", icon: "docker" },
        ],
        images: [],
      },
      {
        title: "Frameworks & Tools",
        description: <>FastAPI, Streamlit, React/Next.js, React Native, GitHub Actions, MLOps pipelines.</>,
        tags: [
          { name: "FastAPI", icon: "fastapi" },
          { name: "React", icon: "react" },
          { name: "Next.js", icon: "nextjs" },
        ],
        images: [],
      },
    ],
  },
  publications: {
    display: true,
    title: "Publications",
    items: [
      {
        name: "Adaptive Thresholding Heuristic for KPI Anomaly Detection",
        description: <>IEEE COMSNETS 2024 (pp. 737–741)</>,
      },
      {
        name: "Continual Federated Learning for Dynamic Data Environments",
        description: <>IEEE PACRIM 2024 (pp. 1–6)</>,
      },
      {
        name: "Better Continual Federated Learning using Generative Adversarial Networks",
        description: <>Under review at IEEE ICMLA 2025</>,
      },
    ],
  },
  awards: {
    display: true,
    title: "Awards & Recognition",
    items: [
      { name: "Samsung PRISM Certificate of Excellence", description: <>2021–2022</> },
      { name: "Mitacs Globalink Research Internship", description: <>2022</> },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about AI and ML...",
  description: `Research notes and articles by ${person.name}`,
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Selected projects and case studies by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Projects & Publications – ${person.name}`,
  description: `Research projects and publications by ${person.name}`,
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
