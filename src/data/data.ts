// All site content lives here. To add a project, add an entry to `projects`:
// the list, folder counts and newest-first order update on their own.
import type {StaticImageData} from 'next/image';

import highwaySim from '../images/projects/highway-sim.jpg';
import packetAnalyzer from '../images/projects/packet-analyzer.jpg';
import sepsis from '../images/projects/sepsis.jpg';
import universityErp from '../images/projects/university-erp.jpg';
import xooms from '../images/projects/xooms.jpg';
import type {LogoKey} from './logos';

export const categories = ['Systems', 'Networking', 'ML', 'Web'] as const;
export type Category = (typeof categories)[number];

export type Project = {
  title: string;
  category: Category;
  /** Month the project finished, as YYYY-MM. Sorts the list. */
  finished: string;
  /** Shown in the list, e.g. "Nov 2026". */
  date: string;
  lang: string;
  summary: string;
  href: string;
  /** A screenshot, or a placeholder tile showing a filename. */
  image?: {src: StaticImageData; alt: string};
  tile?: {file: string; bg: string; fg: string};
};

export const site = {
  name: 'Vaibhav Sahni',
  title: 'Vaibhav Sahni',
  description:
    'Vaibhav Sahni: computer science student at IIIT Delhi. Networking, systems and machine learning projects.',
  resume: '/Vaibhav_Sahni_Resume.pdf',
  email: 'vaibhav24596@iiitd.ac.in',
  github: 'https://github.com/vaibhav-sahni',
  linkedin: 'https://www.linkedin.com/in/vaibhav-sahni-2107b0299/',
};

export const about = {
  intro:
    'CSE at IIIT Delhi, 2024 to 2028. I build networking and systems software, and machine learning models and AI agents.',
  details: 'Gurugram · piano, golf, CTFs',
};

export const research = {
  role: 'Undergraduate Researcher',
  place: 'Network Security Lab, IIIT Delhi',
  date: 'May 2026 to now',
  summary:
    'Detecting cryptocurrency pool mining from flow metadata alone, packet sizes and timing with no payloads, including over VPNs and Tor.',
  note: 'With Dr. Sambuddho Chakravarty and Dr. Richa Gupta. Paper in progress.',
};

// Shown as an icon grid in the Skills window. `logo` picks a mark from logos.ts; without one the
// tile shows `text` instead.
export const skills: {name: string; logo?: LogoKey; text?: string}[] = [
  {name: 'Python', logo: 'python'},
  {name: 'C', logo: 'c'},
  {name: 'C++', logo: 'cplusplus'},
  {name: 'Java', logo: 'openjdk'},
  {name: 'JavaScript', logo: 'javascript'},
  {name: 'TypeScript', logo: 'typescript'},
  {name: 'SQL', text: 'SQL'},
  {name: 'Bash', logo: 'gnubash'},
  {name: 'Linux', logo: 'linux'},
  {name: 'Git', logo: 'git'},
  {name: 'Docker', logo: 'docker'},
  {name: 'Wireshark', logo: 'wireshark'},
  {name: 'tcpdump', text: '$ tcp'},
  {name: 'PyTorch', logo: 'pytorch'},
  {name: 'scikit-learn', logo: 'scikitlearn'},
  {name: 'XGBoost', text: 'XGB'},
  {name: 'NumPy', logo: 'numpy'},
  {name: 'pandas', logo: 'pandas'},
  {name: 'React', logo: 'react'},
  {name: 'FastAPI', logo: 'fastapi'},
  {name: 'Django', logo: 'django'},
  {name: 'PostgreSQL', logo: 'postgresql'},
  {name: 'HTML', logo: 'html5'},
  {name: 'SCSS', logo: 'sass'},
];

const gh = 'https://github.com/vaibhav-sahni/';

export const projects: Project[] = [
  {
    title: 'GAIA agent',
    category: 'ML',
    finished: '2026-12',
    date: 'Dec 2026',
    lang: 'Python',
    summary: 'A tool-using smolagents agent. Scored 50% on GAIA level 1.',
    href: gh + 'gaia-smolagents-agent',
    tile: {file: 'agent.py', bg: '#26361F', fg: '#C6E89A'},
  },
  {
    title: 'Sepsis organ forecasting',
    category: 'ML',
    finished: '2026-11',
    date: 'Nov 2026',
    lang: 'Python',
    summary:
      'Forecasts which organs will worsen in septic ICU patients (MIMIC-IV). Team of six; I built the hourly SOFA scores and targets. 0.87 to 0.94 AUROC at 6 h on five of six organs so far.',
    href: 'https://github.com/vanshjain-88/Hybrid_Digital_Twin',
    image: {src: sepsis, alt: 'Bar chart of AUPRC for each organ, LightGBM against persistence and chance'},
  },
  {
    title: 'Packet analyzer',
    category: 'Networking',
    finished: '2026-11',
    date: 'Nov 2026',
    lang: 'Python',
    summary: 'libpcap capture, IPv4, TCP and UDP decoded by hand, with a CLI and web GUI.',
    href: gh + 'packet-analyzer',
    image: {src: packetAnalyzer, alt: 'The packet analyzer GUI listing captured packets'},
  },
  {
    title: 'Secure file transfer',
    category: 'Networking',
    finished: '2026-10',
    date: 'Oct 2026',
    lang: 'Python',
    summary: 'A multi-client file server over custom TCP, rebuilt with TLS and end-to-end encryption.',
    href: gh + 'secure-file-transfer',
    tile: {file: 'tls_server.py', bg: '#22314D', fg: '#9FD3FF'},
  },
  {
    title: 'Highway simulator',
    category: 'Systems',
    finished: '2025-12',
    date: 'Dec 2025',
    lang: 'Java',
    summary: 'One thread per vehicle, built to show a race condition and its fix.',
    href: gh + 'java-threads-highway-sim',
    image: {src: highwaySim, alt: 'The highway simulator with three vehicles running'},
  },
  {
    title: 'MLFQ scheduler',
    category: 'Systems',
    finished: '2025-12',
    date: 'Dec 2025',
    lang: 'C, RISC-V',
    summary: 'A five-level feedback queue scheduler in the egos-2000 teaching OS kernel.',
    href: gh + 'egos-mlfq-scheduler',
    tile: {file: 'mlfq.c', bg: '#3A2620', fg: '#F5B38A'},
  },
  {
    title: 'University ERP',
    category: 'Networking',
    finished: '2025-11',
    date: 'Nov 2025',
    lang: 'Java',
    summary: 'Swing client and threaded Java server over a custom TCP protocol, with MySQL.',
    href: gh + 'university-erp-java',
    image: {src: universityErp, alt: 'The ERP sign-in screen'},
  },
  {
    title: 'XOOMS',
    category: 'Web',
    finished: '2025-05',
    date: '2025',
    lang: 'React, FastAPI',
    summary: 'A rental platform for renters, owners and admins on PostgreSQL.',
    href: gh + 'staymadesimple',
    image: {src: xooms, alt: 'The XOOMS home page'},
  },
  {
    title: 'RISC-V assembler',
    category: 'Systems',
    finished: '2025-04',
    date: 'Apr 2025',
    lang: 'Python',
    summary: 'An assembler and simulator for a subset of RV32I.',
    href: gh + 'riscv-assembler-simulator',
    tile: {file: 'rv32i.asm', bg: '#2F2A47', fg: '#D4C2FF'},
  },
];
