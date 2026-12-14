const MODULE = 3.048;
const ORIGIN = 10;

// Placeholder QR from the design (21 × 21 modules). Replace with the real WeChat QR before launch.
const dataRows: number[][] = [
  [8, 9],
  [8, 11],
  [8, 9, 10],
  [10, 12],
  [9],
  [9, 10, 11],
  [8, 12],
  [9, 10, 11],
  [0, 1, 2, 3, 5, 6, 7, 8, 10, 17, 20],
  [0, 1, 3, 6, 10, 11, 15, 17, 18],
  [0, 2, 4, 5, 6, 8, 9, 10, 11, 13, 14, 15, 16, 19],
  [3, 7, 8, 9, 10, 14, 16, 19, 20],
  [0, 7, 10, 11, 12, 13, 16, 18],
  [8, 12, 13, 14, 15, 18, 19],
  [9, 14, 17, 20],
  [9, 10, 11, 17, 19],
  [8, 9, 10, 11, 12, 13, 17, 20],
  [8, 9, 11, 12, 13, 17],
  [9, 16, 17, 19, 20],
  [9, 10, 12, 15],
  [12, 13, 14, 15, 16, 18, 19, 20],
];

const finders = [
  [0, 0],
  [14, 0],
  [0, 14],
];

export function WeChatQr() {
  return (
    <svg
      viewBox="0 0 84 84"
      className="size-[84px] shrink-0 rounded-[10px] bg-white transition-transform duration-300 hover:scale-105"
      role="img"
      aria-label="WeChat QR code"
    >
      {finders.map(([column, row]) => {
        const x = ORIGIN + column * MODULE;
        const y = ORIGIN + row * MODULE;
        return (
          <g key={`${column}-${row}`} fill="#020c13">
            <rect
              x={x + MODULE / 2}
              y={y + MODULE / 2}
              width={MODULE * 6}
              height={MODULE * 6}
              fill="none"
              stroke="#020c13"
              strokeWidth={MODULE}
            />
            <rect x={x + MODULE * 2} y={y + MODULE * 2} width={MODULE * 3} height={MODULE * 3} />
          </g>
        );
      })}
      <g fill="#020c13">
        {dataRows.flatMap((columns, row) =>
          columns.map((column) => (
            <rect
              key={`${row}-${column}`}
              x={ORIGIN + column * MODULE}
              y={ORIGIN + row * MODULE}
              width={MODULE}
              height={MODULE}
            />
          )),
        )}
      </g>
    </svg>
  );
}
