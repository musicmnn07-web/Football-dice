import type { SVGProps } from 'react';

export function FootballIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="12" rx="10" ry="5.5" />
      <path d="M12 7v10" />
      <path d="M17.5 9.5c-1.54.83-3.23 1.3-5.5 1.45" />
      <path d="M6.5 9.5c1.54.83 3.23 1.3 5.5 1.45" />
      <path d="M6.5 14.5c1.54-.83 3.23-1.3 5.5-1.45" />
      <path d="M17.5 14.5c-1.54-.83-3.23-1.3-5.5-1.45" />
    </svg>
  );
}
