import {FC, memo} from 'react';

export const FolderIcon: FC<{size?: number}> = memo(({size = 52}) => (
  <svg aria-hidden="true" height={(size * 44) / 52} viewBox="0 0 52 44" width={size}>
    <path
      d="M2 8a4 4 0 0 1 4-4h14l5 5h21a4 4 0 0 1 4 4v25a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z"
      fill="#F5C842"
      stroke="#151515"
      strokeWidth="2"
    />
    <path d="M2 16h48" stroke="#151515" strokeWidth="2" />
  </svg>
));

const Page: FC = memo(() => (
  <>
    <path
      d="M2 4a2 2 0 0 1 2-2h22l12 12v32a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"
      fill="#FFFFFF"
      stroke="#151515"
      strokeWidth="2"
    />
    <path d="M26 2v12h12" fill="none" stroke="#151515" strokeWidth="2" />
  </>
));

export const DocIcon: FC<{size?: number}> = memo(({size = 40}) => (
  <svg aria-hidden="true" height={(size * 50) / 40} viewBox="0 0 40 50" width={size}>
    <Page />
    <path d="M9 24h22M9 31h22M9 38h14" stroke="#6B7A99" strokeWidth="2" />
  </svg>
));

export const PdfIcon: FC<{size?: number}> = memo(({size = 40}) => (
  <svg aria-hidden="true" height={(size * 50) / 40} viewBox="0 0 40 50" width={size}>
    <Page />
    <rect fill="#D9502E" height="14" rx="2" stroke="#151515" strokeWidth="2" width="30" x="0" y="26" />
    <text fill="#FFFFFF" fontFamily="monospace" fontSize="10" fontWeight="600" textAnchor="middle" x="15" y="37">
      PDF
    </text>
  </svg>
));

export const GitHubIcon: FC<{size?: number}> = memo(({size = 50}) => (
  <svg aria-hidden="true" height={size} viewBox="-2 -2 28 28" width={size}>
    <circle cx="12" cy="12" fill="#FFFFFF" r="13" stroke="#151515" strokeWidth="1" />
    <path
      d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
      fill="#151515"
    />
  </svg>
));

export const LinkedInIcon: FC<{size?: number}> = memo(({size = 48}) => (
  <svg aria-hidden="true" height={size} viewBox="0 0 24 24" width={size}>
    <rect fill="#FFFFFF" height="24" rx="4" width="24" />
    <path
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 4.892v6.249zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      fill="#0A66C2"
    />
  </svg>
));

export const PersonIcon: FC<{size?: number}> = memo(({size = 48}) => (
  <svg aria-hidden="true" height={size} viewBox="0 0 48 48" width={size}>
    <circle cx="24" cy="24" fill="#3A7BD5" r="22" stroke="#151515" strokeWidth="2" />
    <circle cx="24" cy="18" fill="#FFFFFF" r="8" stroke="#151515" strokeWidth="2" />
    <path d="M9.5 39c2.5-7 8-10 14.5-10s12 3 14.5 10" fill="#FFFFFF" stroke="#151515" strokeWidth="2" />
  </svg>
));

export const ComputerIcon: FC<{size?: number}> = memo(({size = 50}) => (
  <svg aria-hidden="true" height={(size * 46) / 50} viewBox="0 0 50 46" width={size}>
    <rect fill="#D8D4C8" height="32" rx="3" stroke="#151515" strokeWidth="2" width="46" x="2" y="2" />
    <rect fill="#3A7BD5" height="22" stroke="#151515" strokeWidth="1.5" width="36" x="7" y="7" />
    <path d="M10 25l8-8 6 5 5-4 11 7" fill="none" stroke="#9FD36B" strokeWidth="2" />
    <path d="M19 34l-3 7h18l-3-7" fill="#D8D4C8" stroke="#151515" strokeLinejoin="round" strokeWidth="2" />
    <path d="M11 43h28" stroke="#151515" strokeLinecap="round" strokeWidth="2.5" />
  </svg>
));
