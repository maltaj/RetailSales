/* Simple line icons used across the site. Decorative unless labelled. */
type P = { size?: number; color?: string };
const base = (size: number, color: string, w = 2) => ({
  width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: w,
  strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true,
});
export const LogoIcon = ({ size = 22, color = "#0B7A6F" }: P) => (
  <svg {...base(size, color, 2.2)}><path d="M3 17l5-6 4 4 4-7 5 9" /><path d="M3 21h18" /></svg>
);
export const SearchIcon = ({ size = 20, color = "#4D6575" }: P) => (
  <svg {...base(size, color)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
);
export const BackIcon = ({ size = 20, color = "#4D6575" }: P) => (
  <svg {...base(size, color, 2.2)}><path d="M15 5l-7 7 7 7" /></svg>
);
export const WarnIcon = ({ size = 22, color = "#8A5A00" }: P) => (
  <svg {...base(size, color)}><path d="M12 3l9 16H3z" /><path d="M12 10v4" /><path d="M12 17.5v.01" /></svg>
);
export const CheckIcon = ({ size = 22, color = "#FFFFFF" }: P) => (
  <svg {...base(size, color, 2.4)}><path d="M4 12l5 5L20 6" /></svg>
);
export const InfoIcon = ({ size = 22, color = "#0D2B3E" }: P) => (
  <svg {...base(size, color)}><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8v.01" /></svg>
);
export const BellIcon = ({ size = 20, color = "#FFFFFF" }: P) => (
  <svg {...base(size, color)}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10 21h4" /></svg>
);
