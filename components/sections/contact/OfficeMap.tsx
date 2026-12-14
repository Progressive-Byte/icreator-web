import Image from "next/image";
import type { Office } from "@/lib/content/contact";

type Layer = {
  src: string;
  left: number;
  top: number;
  width: number;
  height: number;
  /** Bleed around the box, copied from the design (stroke and blur overflow). */
  inset?: string;
};

function repeat(count: number, build: (index: number) => Layer) {
  return Array.from({ length: count }, (_, index) => build(index));
}

const shared: Layer[] = [
  { src: "map-road-c.svg", left: 0, top: 40, width: 600, height: 210, inset: "-0.45% 0" },
  { src: "map-pulse.svg", left: 255, top: 105, width: 90, height: 90, inset: "-26.67%" },
  { src: "map-pin.svg", left: 290, top: 140, width: 20, height: 20 },
];

const layers: Record<Office["id"], Layer[]> = {
  "hong-kong": [
    { src: "map-ellipse.svg", left: 300, top: 200, width: 420, height: 200 },
    ...repeat(14, (index) => ({
      src: "hk-h-line.svg",
      left: 0,
      top: -60 + index * 24,
      width: 600,
      height: 60,
      inset: "-0.83% 0",
    })),
    ...repeat(20, (index) => ({
      src: "hk-v-line.svg",
      left: -40 + index * 34,
      top: 0,
      width: 40,
      height: 300,
      inset: "0 -1.24%",
    })),
    { src: "hk-road-a.svg", left: 0, top: 90, width: 600, height: 90, inset: "-1.65% 0" },
    { src: "hk-road-b.svg", left: 120, top: 0, width: 140, height: 300, inset: "-0.21% -0.97%" },
    ...shared,
  ],
  shenzhen: [
    { src: "map-ellipse.svg", left: -160, top: 170, width: 420, height: 200 },
    ...repeat(14, (index) => ({
      src: "sz-h-line.svg",
      left: 0,
      top: -49 + index * 24,
      width: 600,
      height: 56,
      inset: "-0.89% 0",
    })),
    ...repeat(20, (index) => ({
      src: "sz-v-line.svg",
      left: -31 + index * 34,
      top: 0,
      width: 36,
      height: 300,
      inset: "0 -1.38%",
    })),
    { src: "sz-road-a.svg", left: 0, top: 78, width: 600, height: 112, inset: "-1.32% 0" },
    { src: "sz-road-b.svg", left: 160, top: 0, width: 130, height: 300, inset: "-0.2% -1.06%" },
    ...shared,
  ],
};

export function OfficeMap({ office }: { office: Office }) {
  return (
    <div
      aria-hidden
      className="relative h-[300px] w-full overflow-hidden rounded-[10px] bg-[#071621]"
    >
      <div className="absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {layers[office.id].map((layer, index) => (
          <div
            key={`${layer.src}-${index}`}
            className="absolute"
            style={{ left: layer.left, top: layer.top, width: layer.width, height: layer.height }}
          >
            <div className="absolute" style={{ inset: layer.inset ?? 0 }}>
              <Image src={`/images/contact/${layer.src}`} alt="" fill />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
