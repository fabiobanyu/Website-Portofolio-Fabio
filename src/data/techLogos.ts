export const techLogosMap: Record<string, string> = {
  Python: `<svg viewBox="0 0 24 24" fill="none">
    <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8V5.9H12V6.6H6.4C6.4 6.6 3.7 6.3 3.7 10.5C3.7 14.7 6.1 14.5 6.1 14.5H7.5V12.5C7.5 12.5 7.4 10.1 9.9 10.1H14C14 10.1 16.2 10.1 16.2 7.9V4.3C16.2 4.3 16.5 2 11.9 2ZM9.7 3.4C10.2 3.4 10.6 3.8 10.6 4.3C10.6 4.8 10.2 5.2 9.7 5.2C9.2 5.2 8.8 4.8 8.8 4.3C8.8 3.8 9.2 3.4 9.7 3.4Z" fill="#3776AB"/>
    <path d="M12.1 22C16.2 22 15.9 20.2 15.9 20.2V18.1H12V17.4H17.6C17.6 17.4 20.3 17.7 20.3 13.5C20.3 9.3 17.9 9.5 17.9 9.5H16.5V11.5C16.5 11.5 16.6 13.9 14.1 13.9H10C10 13.9 7.8 13.9 7.8 16.1V19.7C7.8 19.7 7.5 22 12.1 22ZM14.3 20.6C13.8 20.6 13.4 20.2 13.4 19.7C13.4 19.2 13.8 18.8 14.3 18.8C14.8 18.8 15.2 19.2 15.2 19.7C15.2 20.2 14.8 20.6 14.3 20.6Z" fill="#FFD43B"/>
  </svg>`,

  R: `<svg viewBox="0 0 24 24" fill="none">
    <ellipse cx="11.5" cy="11.2" rx="9.5" ry="6.6" stroke="#8A939E" stroke-width="2.4"/>
    <path d="M9 7.5H14.2C16.1 7.5 17.4 8.6 17.4 10.3C17.4 11.7 16.5 12.7 15 13L18.2 18.8H15.1L12.3 13.4H11.5V18.8H9V7.5ZM11.5 9.7V11.4H13.8C14.5 11.4 15 11 15 10.5C15 10 14.5 9.7 13.8 9.7H11.5Z" fill="#276DC3"/>
  </svg>`,

  'Pandas & NumPy': `<svg viewBox="0 0 24 24" fill="none">
    <rect x="4" y="4" width="3.2" height="16" rx="1.2" fill="#38BDF8"/>
    <rect x="9" y="3" width="3.2" height="6.5" rx="1.2" fill="#130754" stroke="#60A5FA" stroke-width="0.8"/>
    <rect x="9" y="11" width="3.2" height="3.2" rx="1" fill="#FACC15"/>
    <rect x="9" y="15.6" width="3.2" height="5.4" rx="1.2" fill="#4DABCF"/>
    <rect x="14" y="5" width="3.2" height="5.4" rx="1.2" fill="#4DABCF"/>
    <rect x="14" y="12" width="3.2" height="3.2" rx="1" fill="#E70488"/>
    <rect x="18.8" y="4" width="2.8" height="16" rx="1.2" fill="#38BDF8"/>
  </svg>`,

  'Scikit-Learn': `<svg viewBox="0 0 24 24" fill="none">
    <circle cx="8.5" cy="14" r="5.2" fill="#F89939"/>
    <circle cx="16.2" cy="9.5" r="4.3" fill="#3499CD"/>
    <circle cx="15.5" cy="16.8" r="2.6" fill="#3499CD" opacity="0.8"/>
  </svg>`,

  LightGBM: `<svg viewBox="0 0 24 24" fill="none">
    <polygon points="12,2.5 21,18.5 12,15" fill="#38BDF8"/>
    <polygon points="12,2.5 3,18.5 12,15" fill="#F97316"/>
    <polygon points="3,18.5 21,18.5 12,21.5" fill="#34D399"/>
  </svg>`,

  'Statistical Modeling': `<svg viewBox="0 0 24 24" fill="none">
    <path d="M2.5 19H21.5" stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M3 18C6.5 18 8.2 5.5 12 5.5C15.8 5.5 17.5 18 21 18" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="12" cy="5.5" r="2.2" fill="#E2BE5A"/>
  </svg>`,

  'Jupyter Notebook': `<svg viewBox="0 0 24 24" fill="none">
    <path d="M4.5 9.5C6.3 6.8 9 5.5 12 5.5C15 5.5 17.7 6.8 19.5 9.5" stroke="#F37626" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M19.5 14.5C17.7 17.2 15 18.5 12 18.5C9 18.5 6.3 17.2 4.5 14.5" stroke="#F37626" stroke-width="2.3" stroke-linecap="round"/>
    <circle cx="18.8" cy="4.8" r="1.8" fill="#9E9E9E"/>
    <circle cx="5.2" cy="19.2" r="2" fill="#F37626"/>
    <circle cx="5.8" cy="4.8" r="1.4" fill="#767677"/>
  </svg>`,

  PyTorch: `<svg viewBox="0 0 24 24" fill="none">
    <path d="M12 3.2L8.2 7C5.1 10.1 5.1 15.1 8.2 18.2C11.3 21.3 16.3 21.3 19.4 18.2C22.5 15.1 22.5 10.1 19.4 7L17.6 8.8C19.7 10.9 19.7 14.3 17.6 16.4C15.5 18.5 12.1 18.5 10 16.4C7.9 14.3 7.9 10.9 10 8.8L12 6.8V3.2Z" fill="#EE4C2C"/>
    <circle cx="15.8" cy="5.8" r="1.7" fill="#EE4C2C"/>
  </svg>`,

  'Computer Vision': `<svg viewBox="0 0 24 24" fill="none">
    <path d="M4 8V5.5C4 4.7 4.7 4 5.5 4H8M16 4H18.5C19.3 4 20 4.7 20 5.5V8M20 16V18.5C20 19.3 19.3 20 18.5 20H16M8 20H5.5C4.7 20 4 19.3 4 18.5V16" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
    <circle cx="12" cy="12" r="3.6" stroke="#38BDF8" stroke-width="2"/>
    <circle cx="12" cy="12" r="1.3" fill="#E2BE5A"/>
  </svg>`,

  Bioacoustics: `<svg viewBox="0 0 24 24" fill="none">
    <rect x="3" y="10" width="2.4" height="4" rx="1.2" fill="#38BDF8"/>
    <rect x="7.2" y="6" width="2.4" height="12" rx="1.2" fill="#34D399"/>
    <rect x="11.4" y="3" width="2.4" height="18" rx="1.2" fill="#E2BE5A"/>
    <rect x="15.6" y="7" width="2.4" height="10" rx="1.2" fill="#38BDF8"/>
    <rect x="19.8" y="9.5" width="2.4" height="5" rx="1.2" fill="#A78BFA"/>
  </svg>`,

  PySpark: `<svg viewBox="0 0 24 24" fill="none">
    <polygon points="12,2 14.7,8.8 22,9.3 16.4,14 18.2,21.2 12,17.3 5.8,21.2 7.6,14 2,9.3 9.3,8.8" fill="#E25A1C"/>
    <polygon points="12,6 13.5,10 17.8,10.3 14.5,13 15.5,17.2 12,15 8.5,17.2 9.5,13 6.2,10.3 10.5,10" fill="#FACC15"/>
  </svg>`,

  Neo4j: `<svg viewBox="0 0 24 24" fill="none">
    <line x1="7" y1="7" x2="17" y2="9" stroke="#38BDF8" stroke-width="2"/>
    <line x1="7" y1="7" x2="10" y2="18" stroke="#38BDF8" stroke-width="2"/>
    <line x1="17" y1="9" x2="10" y2="18" stroke="#38BDF8" stroke-width="2"/>
    <circle cx="7" cy="7" r="3.4" fill="#018BFF"/>
    <circle cx="17" cy="9" r="3" fill="#34D399"/>
    <circle cx="10" cy="18" r="3.2" fill="#E2BE5A"/>
  </svg>`,

  SQL: `<svg viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#38BDF8"/>
    <path d="M4.5 5.5V12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12V5.5" stroke="#38BDF8" stroke-width="2"/>
    <path d="M4.5 12V18.5C4.5 20.2 7.9 21.5 12 21.5C16.1 21.5 19.5 20.2 19.5 18.5V12" stroke="#60A5FA" stroke-width="2"/>
  </svg>`,

  Astro: `<svg viewBox="0 0 24 24" fill="none">
    <path d="M12 2.5L5.2 18.2H8.8L10.3 14.5H13.7L15.2 18.2H18.8L12 2.5ZM11.1 11.7L12 9.1L12.9 11.7H11.1Z" fill="#FF5D01"/>
    <path d="M9.6 18.8C9.6 20.4 10.7 21.8 12 22.2C13.3 21.8 14.4 20.4 14.4 18.8C13.4 19.3 10.6 19.3 9.6 18.8Z" fill="#FACC15"/>
  </svg>`,

  'HTML & CSS': `<svg viewBox="0 0 24 24" fill="none">
    <polygon points="3,3 12.5,3 11.7,17.5 7.7,19 3.8,17.5" fill="#E34F26"/>
    <polygon points="11.5,5 21,5 20.2,19.5 16.2,21 12.3,19.5" fill="#1572B6"/>
  </svg>`,

  JavaScript: `<svg viewBox="0 0 24 24" fill="none">
    <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E"/>
    <path d="M10.8 11V16.6C10.8 17.9 10 18.6 8.7 18.6C7.6 18.6 6.9 18 6.5 17.2L8 16.3C8.2 16.7 8.4 17 8.8 17C9.2 17 9.4 16.8 9.4 16.1V11H10.8ZM16.2 18.6C14.7 18.6 13.7 17.9 13.2 16.9L14.6 16.1C15 16.7 15.5 17.1 16.2 17.1C16.9 17.1 17.3 16.8 17.3 16.3C17.3 15.7 16.8 15.5 15.9 15.1L15.4 14.9C14.1 14.3 13.3 13.6 13.3 12.3C13.3 11 14.3 10.1 15.9 10.1C17 10.1 17.8 10.5 18.4 11.5L17 12.4C16.7 11.8 16.4 11.6 15.9 11.6C15.4 11.6 15 11.9 15 12.3C15 12.8 15.4 13 16.2 13.4L16.7 13.6C18.2 14.2 19 14.9 19 16.3C19 17.8 17.8 18.6 16.2 18.6Z" fill="#111827"/>
  </svg>`,

  'React & TypeScript': `<svg viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="2.1" fill="#61DAFB"/>
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" stroke-width="1.6"/>
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" stroke-width="1.6"/>
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#3178C6" stroke-width="1.6"/>
  </svg>`,

  'Node.js': `<svg viewBox="0 0 24 24" fill="none">
    <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="#5FA04E"/>
    <path d="M9.5 9V15L14.5 9V15" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  Streamlit: `<svg viewBox="0 0 24 24" fill="none">
    <path d="M3 8.5L12 14L21 8.5L18.5 18.5H5.5L3 8.5Z" fill="#FF4B4B"/>
    <path d="M7.5 11.2L12 4.5L16.5 11.2L12 14L7.5 11.2Z" fill="#FF7B7B"/>
  </svg>`,

  Tableau: `<svg viewBox="0 0 24 24" fill="none">
    <path d="M12 2.5V7.5M9.5 5H14.5" stroke="#E97627" stroke-width="2" stroke-linecap="round"/>
    <path d="M12 16.5V21.5M9.5 19H14.5" stroke="#E97627" stroke-width="2" stroke-linecap="round"/>
    <path d="M5 9.5V14.5M2.5 12H7.5" stroke="#3B82F6" stroke-width="2" stroke-linecap="round"/>
    <path d="M19 9.5V14.5M16.5 12H21.5" stroke="#3B82F6" stroke-width="2" stroke-linecap="round"/>
    <path d="M12 8.5V15.5M8.5 12H15.5" stroke="#EF4444" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
};

export function getTechLogo(name: string): string {
  return (
    techLogosMap[name] ||
    `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="6" fill="#38BDF8"/></svg>`
  );
}
