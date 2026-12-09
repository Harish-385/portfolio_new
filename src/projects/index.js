// Main 4 Projects with bundled screenshot assets
import l2lBrand from './learn2lead_brand.png';
import l2lHub from './l2l_hub.png';
import l2lResume from './l2l_resume_builder.png';
import l2lAts from './l2l_ats_analysis.png';
import l2lRoadmap from './l2l_roadmap.png';

import certoraBrand from './certora_brand.png';
import certoraMain from './certora.png';
import certoraArch from './cer_arch.png';
import certoraHow from './cer_how.png';

import ritBrand from './rit_brand.png';
import ritHome from './rit_home.png';
import ritCampus from './rit_campus_life.png';
import ritDept from './rit_departments.png';
import ritPlacements from './rit_placements.png';

import millBrand from './ramco_raw_mill_brand.png';
import millScada from './mill_scada_cockpit.png';
import millPid from './mill_pid_schematic.png';
import millFuzzy from './mill_fuzzy_controller.png';
import millHistorian from './mill_process_historian.png';
import millDisturbance from './mill_disturbance_sandbox.png';

export const featuredProjects = [
  {
    id: 'learn2lead',
    num: '01',
    categoryHeader: '01 / MAIN PROJECT',
    category: 'AI / ML',
    categories: ['All Projects', 'AI / ML', 'Web App'],
    watermark: 'L2L',
    badge: 'Featured',
    title: 'Learn2Lead AI',
    role: 'Premium Career Readiness & Skill Progression SaaS.',
    desc: 'An AI-powered learning management platform with resume intelligence, skill tracking, and personalized roadmaps.',
    tags: ['Python', 'Django', 'PostgreSQL', 'LLM'],
    image: l2lBrand,
    screenshots: [
      { title: 'Intelligence Hub', src: l2lHub, desc: 'Student analytics dashboard and roadmap tracker' },
      { title: 'Resume Builder', src: l2lResume, desc: 'Live LaTeX editor with real-time PDF compilation' },
      { title: 'ATS Analysis', src: l2lAts, desc: 'Deep keyword extraction and job description matching' },
      { title: 'Skill Roadmap', src: l2lRoadmap, desc: 'Personalized AI-generated skill development paths' }
    ],
    repo: 'https://github.com/Harish-385',
    live: 'https://learn2lead.ramcoad.com',
    accent: '#FFC900'
  },
  {
    id: 'certora',
    num: '02',
    categoryHeader: '02 / BLOCKCHAIN',
    category: 'Blockchain',
    categories: ['All Projects', 'Blockchain', 'Web App'],
    watermark: 'CER',
    badge: 'Blockchain',
    title: 'Certora',
    role: 'Blockchain Smart Contract Security & Verification.',
    desc: 'Decentralized credential verification on Ethereum Sepolia, providing cryptographic proof, fraud detection, and automated smart contract auditing.',
    tags: ['React', 'Flask', 'Ethereum', 'Solidity'],
    image: certoraBrand,
    screenshots: [
      { title: 'Certificate Verification', src: certoraMain, desc: 'Cryptographic hash checking on Ethereum Sepolia' },
      { title: 'Platform Architecture', src: certoraArch, desc: 'Smart contract layer integrated with REST backend' },
      { title: 'Issuance Workflow', src: certoraHow, desc: 'Batch issuing signed university diplomas' }
    ],
    repo: 'https://github.com/Harish-385/Certora',
    live: 'https://certora-ai.vercel.app',
    accent: '#FFC900'
  },
  {
    id: 'ramco-clg',
    num: '03',
    categoryHeader: '03 / WEB ARCHITECTURE',
    category: 'Web App',
    categories: ['All Projects', 'Web App', 'Data'],
    watermark: 'RIT',
    badge: 'Full-Stack ERP',
    title: 'Ramco Clg Website',
    role: 'Campus Portal & Institutional Enterprise ERP.',
    desc: 'Engineered an institutional portal & ERP utilizing React 19, TypeScript, Django REST Framework, and PostgreSQL with automated document pipelines.',
    tags: ['React 19', 'TypeScript', 'Django', 'PostgreSQL'],
    image: ritBrand,
    screenshots: [
      { title: 'Portal Home', src: ritHome, desc: 'Modern responsive campus landing page' },
      { title: 'Campus Life & Events', src: ritCampus, desc: 'Interactive campus activities and showcase' },
      { title: 'Academic Departments', src: ritDept, desc: 'Course catalogs and faculty management' },
      { title: 'Placements & Stats', src: ritPlacements, desc: 'Real-time placement records and corporate tie-ups' }
    ],
    repo: 'https://github.com/Harish-385',
    live: 'https://ritrjpm.ac.in',
    accent: '#FFC900'
  },
  {
    id: 'ramco-mill',
    num: '04',
    categoryHeader: '04 / INDUSTRIAL ML',
    category: 'AI / ML',
    categories: ['All Projects', 'AI / ML', 'Data'],
    watermark: 'MILL',
    badge: 'Industrial ML',
    title: 'Ramco Mill System',
    role: 'Closed-Loop Autonomous Mill Optimization & ML.',
    desc: 'Intelligent control pipeline for Ramco Cements Raw Mill 02, integrating real-time residue prediction with closed-loop fuzzy automation & SCADA telemetry.',
    tags: ['Python', 'XGBoost', 'scikit-fuzzy', 'SCADA'],
    image: millBrand,
    screenshots: [
      { title: 'SCADA Cockpit', src: millScada, desc: 'Real-time residue fineness prediction & setpoint lock' },
      { title: 'P&ID Digital Twin', src: millPid, desc: 'Mill differential pressure, rollers, and airflow schematic' },
      { title: 'Fuzzy Controller', src: millFuzzy, desc: 'Mamdani expert rule inference & defuzzification' },
      { title: 'Process Historian', src: millHistorian, desc: 'High-speed historical telemetry and stability trends' },
      { title: 'Disturbance Sandbox', src: millDisturbance, desc: 'Autonomous setpoint recovery stress test' }
    ],
    repo: 'https://github.com/Harish-385',
    live: 'https://github.com/Harish-385',
    accent: '#FFC900'
  }
];

export default featuredProjects;

