import React, { useEffect, useRef, useState } from 'react';
import createGlobe, { type Arc, type Globe, type Marker } from 'cobe';

interface HubPreset {
  id: string;
  label: string;
  subtitle: string;
  lat: number;
  lon: number;
}

const HUB_PRESETS: HubPreset[] = [
  {
    id: 'india',
    label: 'India Center',
    subtitle: 'NSE · BSE · MCX Multi-Asset Hub',
    lat: 21.15,
    lon: 77.2,
  },
  {
    id: 'mumbai',
    label: 'Mumbai · NSE / BSE',
    subtitle: '19.08° N, 72.88° E · Equity & Derivatives',
    lat: 19.076,
    lon: 72.8777,
  },
  {
    id: 'delhi',
    label: 'Delhi · Regd. HQ',
    subtitle: '28.61° N, 77.21° E · SEBI RA INH000026859',
    lat: 28.6139,
    lon: 77.209,
  },
  {
    id: 'global',
    label: 'Global MCX Link',
    subtitle: 'COMEX · LME · OPEC Macro Correlation',
    lat: 24.5,
    lon: 48.0,
  },
];

// Convert [lat, lon] to cobe phi/theta so that point faces the viewer cleanly
const locationToAngles = (lat: number, lon: number): [number, number] => [
  Math.PI * 1.5 - (lon * Math.PI) / 180,
  Math.min(0.65, Math.max(-0.4, (lat * Math.PI) / 180 - 0.08)),
];

const MARKET_MARKERS: Marker[] = [
  { location: [19.076, 72.8777], size: 0.085, color: [0.96, 0.82, 0.36], id: 'mumbai' },
  { location: [28.6139, 77.209], size: 0.075, color: [0.96, 0.82, 0.36], id: 'delhi' },
  { location: [23.1645, 72.6369], size: 0.055, color: [0.77, 0.61, 0.22], id: 'gift' },
  { location: [12.9716, 77.5946], size: 0.045, color: [0.45, 0.86, 0.66], id: 'bengaluru' },
  { location: [22.5726, 88.3639], size: 0.045, color: [0.45, 0.86, 0.66], id: 'kolkata' },
  { location: [25.2048, 55.2708], size: 0.04, color: [0.77, 0.61, 0.22], id: 'dubai' },
  { location: [1.3521, 103.8198], size: 0.045, color: [0.77, 0.61, 0.22], id: 'singapore' },
  { location: [51.5072, -0.1276], size: 0.045, color: [0.77, 0.61, 0.22], id: 'london' },
  { location: [40.7128, -74.006], size: 0.045, color: [0.77, 0.61, 0.22], id: 'newyork' },
];

const BASE_ARCS: Omit<Arc, 'progress'>[] = [
  { from: [19.076, 72.8777], to: [28.6139, 77.209], color: [0.96, 0.82, 0.36] },
  { from: [19.076, 72.8777], to: [23.1645, 72.6369], color: [0.45, 0.86, 0.66] },
  { from: [19.076, 72.8777], to: [1.3521, 103.8198], color: [0.77, 0.61, 0.22] },
  { from: [19.076, 72.8777], to: [25.2048, 55.2708], color: [0.77, 0.61, 0.22] },
  { from: [19.076, 72.8777], to: [51.5072, -0.1276], color: [0.55, 0.78, 0.66] },
  { from: [28.6139, 77.209], to: [40.7128, -74.006], color: [0.55, 0.78, 0.66] },
];

export const IndiaMarketGlobe: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeHubId, setActiveHubId] = useState<string>('india');
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const initialAngles = locationToAngles(HUB_PRESETS[0].lat, HUB_PRESETS[0].lon);
  const targetRef = useRef<[number, number]>([...initialAngles]);
  const currentRef = useRef<[number, number]>([...initialAngles]);
  const dragOffsetRef = useRef<number>(0);
  const pointerDownXRef = useRef<number | null>(null);
  const autoSweepRef = useRef<number>(0);
  const visibleRef = useRef<boolean>(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const hub = HUB_PRESETS.find((h) => h.id === activeHubId) ?? HUB_PRESETS[0];
    targetRef.current = locationToAngles(hub.lat, hub.lon);
    dragOffsetRef.current = 0;
  }, [activeHubId]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const testGl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!testGl) {
      setWebglReady(false);
      return;
    }

    let width = Math.max(260, container.clientWidth);
    let globe: Globe | null = null;
    let rafId = 0;
    let arcTick = 0;

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width,
        height: width,
        phi: currentRef.current[0],
        theta: currentRef.current[1],
        dark: 1,
        diffuse: 1.35,
        scale: 1.04,
        mapSamples: 14000,
        mapBrightness: 7.2,
        mapBaseBrightness: 0.08,
        baseColor: [0.055, 0.22, 0.16],
        markerColor: [0.96, 0.82, 0.36],
        glowColor: [0.58, 0.48, 0.22],
        arcColor: [0.85, 0.68, 0.26],
        arcWidth: 0.55,
        arcHeight: 0.28,
        markerElevation: 0.04,
        opacity: 0.96,
        markers: MARKET_MARKERS,
        arcs: BASE_ARCS.map((arc) => ({ ...arc, progress: 1 })),
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const onResize = () => {
      if (!container || !globe) return;
      width = Math.max(260, container.clientWidth);
      globe.update({ width, height: width });
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const renderFrame = () => {
      if (globe && visibleRef.current && document.visibilityState === 'visible') {
        if (!reducedMotion && pointerDownXRef.current === null) {
          // Gentle continuous rotation centered around India with subtle arc pulse
          autoSweepRef.current += 0.0022;
          arcTick = (arcTick + 0.007) % 1;
        }

        const [tPhi, tTheta] = targetRef.current;
        const desiredPhi = tPhi + autoSweepRef.current + dragOffsetRef.current;
        currentRef.current[0] += (desiredPhi - currentRef.current[0]) * 0.08;
        currentRef.current[1] += (tTheta - currentRef.current[1]) * 0.08;

        const animatedArcs: Arc[] = BASE_ARCS.map((arc, idx) => {
          if (reducedMotion) return { ...arc, progress: 1 };
          const head = (arcTick + idx * 0.16) % 1.25;
          const start = Math.max(0, head - 0.55);
          const end = Math.min(1, head);
          return { ...arc, progress: [start, Math.max(start + 0.12, end)] };
        });

        globe.update({
          phi: currentRef.current[0],
          theta: currentRef.current[1],
          arcs: animatedArcs,
        });
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (reducedMotion) {
      globe.update({
        phi: currentRef.current[0],
        theta: currentRef.current[1],
        arcs: BASE_ARCS.map((arc) => ({ ...arc, progress: 1 })),
      });
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      globe?.destroy();
    };
  }, [reducedMotion]);

  const activeHub = HUB_PRESETS.find((h) => h.id === activeHubId) ?? HUB_PRESETS[0];

  return (
    <div className="globe-stage">
      <div className="globe-hud-top">
        <div>
          <div className="mono" style={{ fontSize: 11, color: '#E8C97A', fontWeight: 600 }}>
            INDIA MARKET COVERAGE
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF', marginTop: 2 }}>
            {activeHub.label}
          </div>
        </div>
        <span className="globe-live-badge mono">
          <span className="globe-pulse-dot" aria-hidden="true" />
          NSE · BSE · MCX
        </span>
      </div>

      <div
        ref={containerRef}
        className="globe-canvas-wrap"
        onPointerDown={(e) => {
          pointerDownXRef.current = e.clientX;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (pointerDownXRef.current !== null) {
            const delta = e.clientX - pointerDownXRef.current;
            pointerDownXRef.current = e.clientX;
            dragOffsetRef.current += delta * 0.008;
          }
        }}
        onPointerUp={() => {
          pointerDownXRef.current = null;
        }}
        onPointerCancel={() => {
          pointerDownXRef.current = null;
        }}
        aria-label="Interactive 3D globe highlighting Indian market exchanges in Mumbai, Delhi, GIFT City, and global commodity hubs"
      >
        {webglReady ? (
          <canvas
            ref={canvasRef}
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              cursor: 'grab',
            }}
          />
        ) : (
          <div className="globe-fallback">
            <svg viewBox="0 0 240 240" width="220" height="220" aria-hidden="true">
              <circle cx="120" cy="120" r="98" fill="#0B3326" stroke="#C59B38" strokeWidth="1.5" strokeOpacity="0.65" />
              <ellipse cx="120" cy="120" rx="98" ry="38" fill="none" stroke="#BFD0C6" strokeWidth="0.8" strokeOpacity="0.28" />
              <ellipse cx="120" cy="120" rx="44" ry="98" fill="none" stroke="#BFD0C6" strokeWidth="0.8" strokeOpacity="0.28" />
              <path d="M108 118 Q132 76 164 98" fill="none" stroke="#C59B38" strokeWidth="1.6" />
              <path d="M108 118 Q72 86 58 104" fill="none" stroke="#45DB9F" strokeWidth="1.4" />
              <circle cx="108" cy="118" r="5" fill="#C59B38" />
              <circle cx="114" cy="96" r="4" fill="#E8C97A" />
            </svg>
          </div>
        )}
      </div>

      <div className="globe-hud-bottom">
        <div className="mono" style={{ fontSize: 11.5, color: '#BFD0C6', marginBottom: 10 }}>
          {activeHub.subtitle}
        </div>
        <div className="globe-hub-pills" role="group" aria-label="Focus Exchange Coordinates">
          {HUB_PRESETS.map((hub) => (
            <button
              key={hub.id}
              type="button"
              onClick={() => setActiveHubId(hub.id)}
              className={`globe-hub-pill ${hub.id === activeHubId ? 'globe-hub-pill--active' : ''}`}
            >
              {hub.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
