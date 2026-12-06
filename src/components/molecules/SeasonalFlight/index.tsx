import { CSSProperties, ReactElement, useEffect, useState } from 'react';
import { TSeason, getSeasonFromLocation } from '@/utils/getSeason';

type TFlight = {
  count: number;
  size: [number, number];
  duration: [number, number];
  delay: number;
  top: [number, number];
  drop: [number, number];
};

// 季節ごとの数・大きさ(px)・横切る秒数・出発の遅れ(秒)・出発高さと移動量(vh)
const FLIGHTS: Record<TSeason, TFlight> = {
  spring: {
    count: 22,
    size: [12, 18],
    duration: [7, 11],
    delay: 3,
    top: [-5, 30],
    drop: [25, 55],
  },
  summer: {
    count: 3,
    size: [36, 46],
    duration: [3.4, 4.6],
    delay: 2,
    top: [4, 30],
    drop: [10, 22],
  },
  autumn: {
    count: 16,
    size: [16, 24],
    duration: [8, 12],
    delay: 3,
    top: [-5, 25],
    drop: [30, 60],
  },
  winter: {
    count: 40,
    size: [4, 9],
    duration: [9, 14],
    delay: 4,
    top: [-5, 35],
    drop: [20, 50],
  },
};

const between = ([min, max]: [number, number]) =>
  min + Math.random() * (max - min);

type TItem = { key: number; style: CSSProperties };

const createItems = ({ count, size, duration, delay, top, drop }: TFlight) =>
  Array.from({ length: count }, (_, key) => {
    const vars: Record<string, string> = {
      '--y': `${between(top)}vh`,
      '--dy': `${between(drop)}vh`,
      '--size': `${between(size)}px`,
      '--dur': `${between(duration)}s`,
      '--delay': `${Math.random() * delay}s`,
      '--spin': `${between([0.9, 1.8])}s`,
      '--r0': `${between([-60, 0])}deg`,
      '--r1': `${between([90, 240])}deg`,
    };
    return { key, style: vars as CSSProperties };
  });

const Petal = () => (
  <svg className="sky-flight_body" viewBox="0 0 20 24">
    <path
      fill="#f8c3d1"
      d="M10 24C3 18 0 12 2 6 3 2 6 0 8 2l2 3 2-3c2-2 5 0 6 4 2 6-1 12-8 18Z"
    />
  </svg>
);

const Ginkgo = () => (
  <svg className="sky-flight_body" viewBox="0 0 24 24">
    <path stroke="#c9961a" strokeWidth="1.4" d="M12 23v-9" />
    <path
      fill="#f2c230"
      d="M12 14C6 14 1 9 2 3c4-2 8-1 10 2.5C14 2 18 1 22 3c1 6-4 11-10 11Z"
    />
  </svg>
);

const Swallow = () => (
  <svg className="sky-flight_body" viewBox="0 0 48 32">
    <path
      fill="#1d2540"
      d="M44 16c-2-2.5-6-3-10-2l-12 1L4 9l8 7-8 7 18-6 12 1c4 1 8 .5 10-2Z"
    />
    <path
      className="sky-swallow_wings"
      fill="#26304f"
      d="M34 14.5C28 8 20 3 10 1c6 5 12 10 15 14Zm0 3C28 24 20 29 10 31c6-5 12-10 15-14Z"
    />
  </svg>
);

const Snow = () => <span className="sky-flight_body" />;

const SHAPES: Record<TSeason, () => ReactElement> = {
  spring: Petal,
  summer: Swallow,
  autumn: Ginkgo,
  winter: Snow,
};

// ページを読み込んだ最初の描画で一度だけ飛ばす(クライアント遷移では再生しない)
let hasFlown = false;

export const SeasonalFlight = () => {
  const [flight, setFlight] = useState<{ season: TSeason; items: TItem[] }>();

  useEffect(() => {
    if (hasFlown) return undefined;
    hasFlown = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const season = getSeasonFromLocation(window.location.search, new Date());
    const config = FLIGHTS[season];
    setFlight({ season, items: createItems(config) });

    const lifetime = (config.duration[1] + config.delay) * 1000 + 500;
    const timer = window.setTimeout(() => setFlight(undefined), lifetime);
    return () => window.clearTimeout(timer);
  }, []);

  if (!flight) return null;
  const Shape = SHAPES[flight.season];

  return (
    <div
      className={`sky-flight sky-flight--${flight.season}`}
      aria-hidden="true"
    >
      {flight.items.map(({ key, style }) => (
        <span key={key} className="sky-flight_item" style={style}>
          <Shape />
        </span>
      ))}
    </div>
  );
};

export default SeasonalFlight;
