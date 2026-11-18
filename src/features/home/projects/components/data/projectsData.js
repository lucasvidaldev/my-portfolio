import ImgNexus from '../../../../../assets/images/projects/img_nexusbjj.jpg';
import ImgDetector from '../../../../../assets/images/projects/detector.jpg';
import ImgBikestar from '../../../../../assets/images/projects/img_bikestar.jpg';
import ImgMerchantpulse from '../../../../../assets/images/projects/merchantpulse.jpg';

export const projects = [
  {
    id: 'merchantpulse',
    img: ImgMerchantpulse,
    eyebrow: 'São Roque - São Paulo - 2026',
    title: 'Merchant Pulse AI',
    bullets: [
      'Cockpit operacional com IA para predição de risco e churn em carteiras de restaurantes',
      'Pipeline automatizado no n8n para ingestão diária de métricas e scoring preditivo',
      'Arquitetura full-stack em tempo real com diagnóstico assistido e planos de ação',
    ],
    techs: [
      'Next.js',
      'TypeScript',
      'HTML5',
      'Supabase',
      'n8n',
      'AI Copilot',
      'Tailwind CSS',
      'Vercel',
      'v0',
    ],
    deploy: 'https://merchant-pulse-ai.vercel.app',
    github: 'https://github.com/lucasvidaldev/merchant-pulse',
  },
  {
    id: 'detectorAI',
    img: ImgDetector,
    eyebrow: 'São Roque - São Paulo - 2026',
    title: 'Detector de Fraudes em Tempo Real com IA',
    bullets: [
      'Desenvolvi API com FastAPI integrando modelo de IA para detecção de fraudes',
      'Criei dashboard em tempo real com Streamlit para monitoramento de métricas',
      'Simulei ingestão contínua de transações financeiras integradas ao SQLite',
    ],
    techs: ['FastAPI (Python)', 'Streamlit', 'Scikit-Learn', 'SQLite'],
    deploy: 'https://github.com/lucasvidaldev/detector-fraudes-ia',
    github: 'https://github.com/lucasvidaldev/detector-fraudes-ia',
  },
  {
    id: 'bikestar',
    img: ImgBikestar,
    eyebrow: 'São Roque - São Paulo - 2026',
    title: 'Bikestar',
    bullets: [
      'Reestruturei layout originalmente da Origamid com foco em explorar meus conhecimentos',
      'Melhorei navegação e consistência visual',
      'Interface moderna baseada no Bikecraft utilizando apenas o Vanilla JS',
    ],
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Figma', 'UX/UI', 'Responsivo'],
    deploy: 'https://newbikestar.netlify.app/',
    github: 'https://github.com/lucasvidaldev/bikestar',
  },
  {
    id: 'nexus',
    img: ImgNexus,
    eyebrow: 'São Roque - São Paulo - 2026',
    title: 'Nexus - BJJ Academy',
    bullets: [
      'Layout construido do Zero, com foco em UX/UI',
      'Melhorei navegação e consistência visual',
      'Interface moderna baseada no em projetos do Awwwards',
    ],
    techs: [
      'React',
      'JavaScript',
      'HTML5',
      'CSS Modules',
      'Responsivo Design',
      'Figma',
      'UX/UI Design',
    ],
    deploy: 'https://nexusbjjacademy.netlify.app/',
    github: 'https://github.com/jobslucasvidal-design/nexusbjjacademy',
  },
];
