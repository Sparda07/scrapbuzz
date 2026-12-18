// Line icons for the home sections, drawn on a 24 grid: 1.6 stroke, round ends, no fill, the same voice as the
// brand kit's block icons.
const P: Record<string, string> = {
  globe: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 3c-2.5 2.6-3.7 5.6-3.7 9s1.2 6.4 3.7 9M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9M3 12h18",
  store: "M4 9l1.2-4.5h13.6L20 9M4 9h16M4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3M5.5 12v7.5h13V12M10 19.5v-4h4v4",
  calendar: "M5 5.5h14a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1ZM4 10h16M8 3.5v4M16 3.5v4M8 14h2M14 14h2",
  card: "M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1ZM3 10h18M7 15h3",
  users: "M9 11a3.2 3.2 0 1 0 0-6.4a3.2 3.2 0 1 0 0 6.4M3.5 19.5v-.8A4.7 4.7 0 0 1 8.2 14h1.6a4.7 4.7 0 0 1 4.7 4.7v.8M15.5 4.8a3.2 3.2 0 0 1 0 6.2M17.5 14.2a4.7 4.7 0 0 1 3 4.4v.9",
  funnel: "M4 5h16l-6 7.5V19l-4-2v-4.5Z",
  box: "M12 3l8 4.5v9L12 21l-8-4.5v-9ZM4 7.5l8 4.5l8-4.5M12 12v9",
  invoice: "M6 3h9l3 3v15l-2.2-1.4L13.5 21l-2.2-1.4L9 21l-2.2-1.4L6 21ZM9 9h6M9 13h6M9 17h3",
  stack: "M12 3l9 4.5l-9 4.5l-9-4.5ZM3 12l9 4.5l9-4.5M3 16.5l9 4.5l9-4.5",
  cart: "M3 4h2.5l2.3 11h10.4l2-8H6.6M9 20a1 1 0 1 0 0-.1M17 20a1 1 0 1 0 0-.1",
  badge: "M12 12a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7M6 20.5c.6-3.3 3-5.5 6-5.5s5.4 2.2 6 5.5",
  wallet: "M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3M16 13.5h1",
  clock: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3.5 2",
  chart: "M4 4v15a1 1 0 0 0 1 1h15M8 16v-4M12 16V8M16 16v-6",
  bot: "M6 8h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM12 8V5M12 4h.01M9 13v1M15 13v1M2 13v2M22 13v2",
  chat: "M5 4.5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H5a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z",
  thumb: "M7 11v9H4v-9ZM7 11l4-7.5c1.4 0 2.3 1 2 2.4L12.4 10H18a2 2 0 0 1 2 2.3l-1.1 6A2 2 0 0 1 17 20H7",
  camera: "M7 3.5h10A3.5 3.5 0 0 1 20.5 7v10a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17V7A3.5 3.5 0 0 1 7 3.5ZM12 15.8a3.8 3.8 0 1 0 0-7.6a3.8 3.8 0 1 0 0 7.6M17 7h.01",
  megaphone: "M3.5 10v4h3l7.5 5V5L6.5 10ZM6.5 14l1.3 5.5h2.4M17.5 9.5a3.5 3.5 0 0 1 0 5",
  mail: "M4 5.5h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1ZM3.5 6.5l8.5 6.5l8.5-6.5",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13a6.5 6.5 0 1 0 0 13M15.3 15.3L20.5 20.5",
  pulse: "M3 12h4l2.5-6l5 12l2.5-6h4",
  truck: "M3 6h11v10H3ZM14 9.5h3.5L21 13v3h-7M7 19a1.7 1.7 0 1 0 0-3.4a1.7 1.7 0 1 0 0 3.4M17.5 19a1.7 1.7 0 1 0 0-3.4a1.7 1.7 0 1 0 0 3.4",
  panel: "M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM9 4v16M12.5 9h5M12.5 13h5M12.5 17h3",
  shield: "M12 3l7.5 3v5.5c0 4.6-3.1 8.2-7.5 9.5c-4.4-1.3-7.5-4.9-7.5-9.5V6ZM8.8 12.2l2.2 2.2l4.3-4.4",
  lock: "M6.5 10.5h11a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-8.5a1 1 0 0 1 1-1ZM8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5",
  layout: "M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM3 9h18M10 9v11",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8ZM18.5 15.5l.8 2.2l2.2.8l-2.2.8l-.8 2.2l-.8-2.2l-2.2-.8l2.2-.8Z",
  bolt: "M13 3L5 13.5h6L10 21l8-10.5h-6Z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  arrow: "M5 12h14M13 6l6 6l-6 6",
  external: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  wrench: "M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2ZM14.5 6.5L17 4l3 3l-2.5 2.5",
};

export default function Ic({ name, className }: { name: keyof typeof P | string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className ? `ic ${className}` : "ic"}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={P[name]} />
    </svg>
  );
}
