import type { SVGProps } from "react";

/**
 * Brand icons. Lucide v1 removed brand glyphs (GitHub/LinkedIn/X), so we ship
 * lightweight, accessible SVGs here. The `size` prop keeps the API identical to
 * lucide icons so they're interchangeable across the app.
 */
type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };

function base({ size = 24, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    focusable: false as const,
    ...props,
  };
}

export function GithubIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} fill="currentColor">
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.23 0 4.63-2.81 5.65-5.49 5.95.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function XIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function LeetcodeIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} fill="currentColor">
      <path d="M13.483 0a1.37 1.37 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.27 5.27 0 0 0-1.3 2.41 5.07 5.07 0 0 0 .054 2.554 5.27 5.27 0 0 0 1.494 2.41l4.945 4.926a1.5 1.5 0 0 0 2.117-.078 1.5 1.5 0 0 0-.078-2.116l-4.945-4.926a2.27 2.27 0 0 1-.642-1.038 2.07 2.07 0 0 1-.022-1.041 2.27 2.27 0 0 1 .56-1.036l3.854-4.126 5.405-5.788A1.37 1.37 0 0 0 13.483 0Zm6.18 4.665h-7.04a1.5 1.5 0 1 0 0 3h7.04a1.5 1.5 0 0 0 0-3Zm-9.27 8.566a1.5 1.5 0 0 0 0 3h9.79a1.5 1.5 0 0 0 0-3h-9.79Z" />
    </svg>
  );
}
