const paths = {
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92Z" />,
  mail: (<><rect x="2" y="4" width="20" height="16" /><polyline points="22 6 12 13 2 6" /></>),
  pin: (<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0Z" /><circle cx="12" cy="10" r="3" /></>),
  clock: (<><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>),
  arrow: <polyline points="9 6 15 12 9 18" />,
  arrowR: (<><line x1="3" y1="12" x2="21" y2="12" /><polyline points="14 5 21 12 14 19" /></>),
  arrowDown: <polyline points="6 9 12 15 18 9" />,
  arrowUpRight: (<><polyline points="7 17 17 7" /><polyline points="7 7 17 7 17 17" /></>),
  check: <polyline points="20 6 9 17 4 12" />,
  plus: (<><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>),
  minus: <line x1="5" y1="12" x2="19" y2="12" />,
  menu: (<><line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="17" x2="21" y2="17" /></>),
  close: (<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>),
  star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
  shield: (<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><polyline points="9 12 11 14 15 10" /></>),
  flame: <path d="M12 2s4 5 4 9a4 4 0 0 1-8 0c0-1 .5-2 1-3-1 1-3 3-3 6a6 6 0 0 0 12 0c0-6-6-12-6-12Z" />,
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  /* services */
  worcester: (<>
    <rect x="5" y="3" width="14" height="18" rx="1" />
    <line x1="5" y1="9" x2="19" y2="9" />
    <circle cx="12" cy="14" r="2.5" />
    <line x1="8" y1="6" x2="8.01" y2="6" />
    <line x1="12" y1="6" x2="12.01" y2="6" />
    <line x1="16" y1="6" x2="16.01" y2="6" />
  </>),
  servicerepairs: (<>
    <path d="M14.7 6.3a4 4 0 1 0 3 3l-3.2 3.2-2.8-2.8 3-3.4Z" />
    <path d="M9.5 12 3 18.5 5.5 21l6.5-6.5" />
  </>),
  centralheating: (<>
    <rect x="3" y="6" width="18" height="14" />
    <line x1="7" y1="6" x2="7" y2="20" />
    <line x1="11" y1="6" x2="11" y2="20" />
    <line x1="15" y1="6" x2="15" y2="20" />
    <line x1="19" y1="6" x2="19" y2="20" />
  </>),
  plumbingbathrooms: (<>
    <path d="M2 13h20" />
    <path d="M4 13v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
    <path d="M6 13V6a2 2 0 0 1 2-2h1l2 2" />
  </>),
  gassafe: (<>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <polyline points="9 12 11 14 15 10" />
  </>),
};

export default function Icon({ name, size = 24, color = "currentColor", strokeWidth = 2, className = "", ...rest }) {
  const node = paths[name];
  if (!node) return null;
  const filled = name === "star" || name === "facebook" || name === "flame";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size} height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : "none"}
      stroke={filled ? "none" : color}
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {node}
    </svg>
  );
}
