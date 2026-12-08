import React, { useMemo, useRef, useState } from 'react';
import {
  MapPin,
  Compass,
  BookOpen,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Crosshair,
} from 'lucide-react';
import { SEED_MAP_LOCATIONS } from '../../data/seedMapLocations';
import { resolvePassageFromReference } from '../../data/bookGroups';
import { useStudyStore } from '../../store/useStudyStore';

const MAP_W = 600;
const MAP_H = 450;

const ALWAYS_LABELED_NEAR_EAST = new Set([
  'loc-goshen',
  'loc-wilderness-sin',
  'loc-mount-sinai',
  'loc-jerusalem',
  'loc-galilee',
  'loc-ur',
  'loc-babylon',
  'loc-haran',
  'loc-uz',
]);

const LABEL_BELOW_IDS = new Set([
  'loc-marah',
  'loc-rephidim',
  'loc-bethlehem',
  'loc-patmos',
  'loc-corinth',
  'loc-nazareth',
  'loc-mount-sinai',
  'loc-en-gedi',
  'loc-hebron',
]);

function clampPan(
  panX: number,
  panY: number,
  zoom: number
): { x: number; y: number } {
  if (zoom <= 1) return { x: 0, y: 0 };
  const maxX = (MAP_W - MAP_W / zoom) / 2;
  const maxY = (MAP_H - MAP_H / zoom) / 2;
  return {
    x: Math.max(-maxX, Math.min(maxX, panX)),
    y: Math.max(-maxY, Math.min(maxY, panY)),
  };
}

function MountainRidge({
  peaks,
  scale = 1,
}: {
  peaks: Array<[number, number]>;
  scale?: number;
}) {
  return (
    <g opacity="0.72" pointerEvents="none">
      {peaks.map(([x, y], idx) => {
        const w = 14 * scale;
        const h = 11 * scale;
        return (
          <g key={idx} transform={`translate(${x}, ${y})`}>
            <path
              d={`M ${-w} ${h * 0.45} L 0 ${-h * 0.6} L ${w} ${h * 0.45} Z`}
              fill="#D4C2A3"
            />
            <path
              d={`M 0 ${-h * 0.6} L ${w} ${h * 0.45} L ${w * 0.15} ${h * 0.45} Z`}
              fill="#B9A381"
            />
            <path
              d={`M ${-w} ${h * 0.45} L 0 ${-h * 0.6} L ${w} ${h * 0.45}`}
              fill="none"
              stroke="#8E795B"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      })}
    </g>
  );
}

function CompassRose({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`} opacity="0.88" pointerEvents="none">
      <circle r="21" fill="#FAF5E8" fillOpacity="0.65" stroke="#B89B6A" strokeWidth="0.8" />
      <circle r="17" fill="none" stroke="#B89B6A" strokeWidth="0.5" strokeDasharray="2 2" />
      {/* Intercardinal points */}
      <polygon points="0,-13 2.5,-2.5 0,0 -2.5,-2.5" fill="#9A8565" transform="rotate(45)" />
      <polygon points="0,-13 2.5,-2.5 0,0 -2.5,-2.5" fill="#9A8565" transform="rotate(135)" />
      <polygon points="0,-13 2.5,-2.5 0,0 -2.5,-2.5" fill="#9A8565" transform="rotate(225)" />
      <polygon points="0,-13 2.5,-2.5 0,0 -2.5,-2.5" fill="#9A8565" transform="rotate(315)" />
      {/* Cardinal points */}
      <polygon points="0,-19 3.6,-3.6 0,0" fill="#8B3A2B" />
      <polygon points="0,-19 -3.6,-3.6 0,0" fill="#C88A6B" />
      <polygon points="0,19 3.2,3.2 0,0 -3.2,3.2" fill="#285842" />
      <polygon points="19,0 3.2,3.2 0,0 3.2,-3.2" fill="#285842" />
      <polygon points="-19,0 -3.2,3.2 0,0 -3.2,-3.2" fill="#285842" />
      <circle r="2.2" fill="#FAF5E8" stroke="#8B3A2B" strokeWidth="0.9" />
      <text
        y="-23"
        textAnchor="middle"
        fill="#7A5629"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="serif"
      >
        N
      </text>
    </g>
  );
}

export const MapView: React.FC = () => {
  const { navigateToPassage, selectedExploreItem } = useStudyStore();

  const initialPin =
    selectedExploreItem && selectedExploreItem.startsWith('loc-')
      ? selectedExploreItem
      : 'loc-wilderness-sin';

  const [activePinId, setActivePinId] = useState<string>(initialPin);
  const [regionTab, setRegionTab] = useState<'near-east' | 'mediterranean'>(() => {
    const found = SEED_MAP_LOCATIONS.find((l) => l.id === initialPin);
    return found?.region === 'mediterranean' ? 'mediterranean' : 'near-east';
  });
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragState = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
    moved: false,
  });

  const [prevExploreItem, setPrevExploreItem] = useState(selectedExploreItem);
  if (selectedExploreItem !== prevExploreItem) {
    setPrevExploreItem(selectedExploreItem);
    if (selectedExploreItem && selectedExploreItem.startsWith('loc-')) {
      const found = SEED_MAP_LOCATIONS.find((l) => l.id === selectedExploreItem);
      if (found) {
        setActivePinId(found.id);
        setRegionTab(found.region === 'mediterranean' ? 'mediterranean' : 'near-east');
        setZoom(1);
        setPan({ x: 0, y: 0 });
      }
    }
  }

  const regionPins = useMemo(
    () =>
      SEED_MAP_LOCATIONS.filter(
        (loc) => (loc.region || 'near-east') === regionTab
      ),
    [regionTab]
  );

  const activeLocation =
    regionPins.find((loc) => loc.id === activePinId) ||
    SEED_MAP_LOCATIONS.find((loc) => loc.id === activePinId) ||
    regionPins[0] ||
    SEED_MAP_LOCATIONS[0];

  const handleRegionChange = (nextRegion: 'near-east' | 'mediterranean') => {
    setRegionTab(nextRegion);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    const firstInRegion = SEED_MAP_LOCATIONS.find(
      (loc) => (loc.region || 'near-east') === nextRegion
    );
    if (firstInRegion) setActivePinId(firstInRegion.id);
  };

  const focusLocation = (locId: string, targetZoom?: number) => {
    setActivePinId(locId);
    const target = regionPins.find((l) => l.id === locId);
    if (!target) return;
    const nextZoom = targetZoom ?? zoom;
    if (nextZoom > 1) {
      const cx = (target.xPercent / 100) * MAP_W;
      const cy = (target.yPercent / 100) * MAP_H;
      setZoom(nextZoom);
      setPan(clampPan(cx - MAP_W / 2, cy - MAP_H / 2, nextZoom));
    }
  };

  const adjustZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.max(1, Math.min(2.8, Number((prev + delta).toFixed(2))));
      setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (zoom <= 1) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
      moved: false,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragState.current.active || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const dxPx = e.clientX - dragState.current.startX;
    const dyPx = e.clientY - dragState.current.startY;
    if (Math.hypot(dxPx, dyPx) > 4) {
      dragState.current.moved = true;
    }
    const vbW = MAP_W / zoom;
    const vbH = MAP_H / zoom;
    const dxSvg = (dxPx / Math.max(1, rect.width)) * vbW;
    const dySvg = (dyPx / Math.max(1, rect.height)) * vbH;
    setPan(
      clampPan(
        dragState.current.origPanX - dxSvg,
        dragState.current.origPanY - dySvg,
        zoom
      )
    );
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const handleJumpToPassage = (passage: string) => {
    const firstPart = passage.split(',')[0].trim();
    const { chapterId, verseNumber } = resolvePassageFromReference(firstPart);
    navigateToPassage(chapterId, verseNumber);
  };

  // Compute active SVG viewBox from pan & zoom
  const vbW = MAP_W / zoom;
  const vbH = MAP_H / zoom;
  const vbX = (MAP_W - vbW) / 2 + pan.x;
  const vbY = (MAP_H - vbH) / 2 + pan.y;

  // Scale pin & label sizes gently when zoomed so details stay crisp without ballooning
  const invScale = 1 / Math.pow(zoom, 0.55);

  return (
    <div className="space-y-4">
      {/* Region Switcher */}
      <div className="bg-[#F3EFE6] p-1 rounded-2xl border border-[#E5DFD5] grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => handleRegionChange('near-east')}
          className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            regionTab === 'near-east'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          Holy Land &amp; Sinai (OT / Gospels)
        </button>
        <button
          type="button"
          onClick={() => handleRegionChange('mediterranean')}
          className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            regionTab === 'mediterranean'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          Mediterranean &amp; Paul’s Journeys (NT)
        </button>
      </div>

      {/* Intro info bar */}
      <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-[#76746E] px-1">
        <span className="flex items-center gap-1.5 font-medium">
          <Compass className="w-4 h-4 text-[#8B3A2B]" />
          {regionTab === 'near-east'
            ? 'Ancient Near East & Sinai Atlas'
            : 'Roman Mediterranean & Apostolic Voyages'}
        </span>
        <span className="text-[0.6875rem] text-[#285842] font-semibold">
          {zoom > 1 ? 'Drag to pan · Tap pin to inspect' : 'Tap any pin or zoom to explore'}
        </span>
      </div>

      {/* Antique Cartographic Map Canvas */}
      <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-2 border-[#D4C5A9] bg-[#EADEC4] shadow-md select-none">
        <svg
          ref={svgRef}
          viewBox={`${vbX.toFixed(2)} ${vbY.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`w-full h-full touch-none ${
            zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
          }`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Warm Antique Parchment Gradient */}
            <radialGradient id="parchmentBase" cx="52%" cy="46%" r="68%">
              <stop offset="0%" stopColor="#FAF4E4" />
              <stop offset="62%" stopColor="#EFE3C8" />
              <stop offset="100%" stopColor="#DECBAE" />
            </radialGradient>

            {/* Sea Gradient */}
            <linearGradient id="seaDepth" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B8D0CB" />
              <stop offset="55%" stopColor="#9DBBB5" />
              <stop offset="100%" stopColor="#89ABA5" />
            </linearGradient>

            {/* Subtle Paper Grain */}
            <filter id="paperGrain" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.75"
                numOctaves="3"
                seed="11"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0"
                in="noise"
                result="softNoise"
              />
              <feComposite in="SourceGraphic" in2="softNoise" operator="over" />
            </filter>

            {/* Pin Drop Shadow */}
            <filter id="pinShadow" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="1.4" stdDeviation="1.4" floodColor="#2C261E" floodOpacity="0.28" />
            </filter>

            {/* Desert Stipple Pattern */}
            <pattern id="desertStipple" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="4" r="0.55" fill="#B59E79" opacity="0.4" />
              <circle cx="11" cy="10" r="0.6" fill="#B59E79" opacity="0.35" />
              <circle cx="7" cy="14" r="0.45" fill="#A68E68" opacity="0.35" />
            </pattern>
          </defs>

          {/* Base Parchment */}
          <rect width={MAP_W} height={MAP_H} fill="url(#parchmentBase)" />

          {/* Subtle Latitude / Longitude Cartographic Graticule */}
          <g stroke="#B8A37E" strokeWidth="0.45" strokeDasharray="3 4" opacity="0.42" pointerEvents="none">
            {[90, 180, 270, 360].map((y) => (
              <line key={`lat-${y}`} x1="0" y1={y} x2={MAP_W} y2={y} />
            ))}
            {[100, 200, 300, 400, 500].map((x) => (
              <line key={`lon-${x}`} x1={x} y1="0" x2={x} y2={MAP_H} />
            ))}
          </g>

          {regionTab === 'near-east' ? (
            <>
              {/* Great Sea (Mediterranean) with organic Phoenician/Levantine/Delta coastline */}
              <path
                d="M 0 0 L 315 0 C 304 28 294 52 272 72 C 254 84 246 92 250 112 C 252 135 242 158 228 176 C 210 198 175 206 142 206 C 118 206 94 202 68 205 C 44 208 20 206 0 214 Z"
                fill="url(#seaDepth)"
              />
              {/* Coastal Bathymetry Ripples */}
              <path
                d="M 307 0 C 296 28 286 50 264 70 C 246 82 238 92 242 112 C 244 135 234 156 220 172 C 202 192 168 199 138 199 C 114 199 90 196 66 198 C 42 200 18 199 0 206"
                fill="none"
                stroke="#FAF4E4"
                strokeWidth="1.2"
                opacity="0.48"
              />
              <path
                d="M 297 0 C 287 26 277 48 256 66 C 238 78 230 90 234 110 C 236 132 226 151 212 166 C 194 185 162 191 134 191 C 110 191 88 188 64 190 C 40 192 16 191 0 197"
                fill="none"
                stroke="#6E928A"
                strokeWidth="0.7"
                strokeDasharray="4 3"
                opacity="0.45"
              />

              {/* Red Sea (Yam Suph): Gulf of Suez + Gulf of Aqaba framing Sinai Peninsula */}
              <path
                d="M 142 245 C 156 254 166 276 176 306 C 188 340 202 382 224 450 L 180 450 C 166 396 154 352 140 310 C 132 284 128 262 135 247 Z"
                fill="url(#seaDepth)"
              />
              <path
                d="M 288 288 C 296 314 294 354 282 400 L 270 450 L 296 450 C 312 392 312 332 296 286 Z"
                fill="url(#seaDepth)"
              />
              {/* Red Sea Shoreline Highlights */}
              <path
                d="M 142 245 C 156 254 166 276 176 306 C 188 340 202 382 224 450"
                fill="none"
                stroke="#769A92"
                strokeWidth="1"
              />
              <path
                d="M 288 288 C 296 314 294 354 282 400 L 270 450"
                fill="none"
                stroke="#769A92"
                strokeWidth="1"
              />

              {/* Desert & Sinai Stipple */}
              <path
                d="M 162 252 L 284 252 L 272 415 L 222 415 Z"
                fill="url(#desertStipple)"
              />
              <ellipse cx="475" cy="245" rx="75" ry="60" fill="url(#desertStipple)" />

              {/* Nile River & Delta */}
              <path
                d="M 32 450 C 44 388 56 320 64 238 C 68 220 82 212 102 206"
                fill="none"
                stroke="#85ADA5"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M 64 238 C 56 222 46 214 36 207 M 64 238 C 72 222 76 212 78 205"
                fill="none"
                stroke="#85ADA5"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <text
                x="34"
                y="340"
                fill="#5B8179"
                fontSize="9"
                fontStyle="italic"
                fontFamily="serif"
                transform="rotate(-78 34 340)"
              >
                Nile River
              </text>

              {/* Sea of Galilee, Jordan River & Dead Sea */}
              <path
                d="M 388 92 C 394 92 396 99 393 105 C 390 109 385 107 384 101 C 383 96 385 92 388 92 Z"
                fill="#85ADA5"
                stroke="#648B83"
                strokeWidth="0.9"
              />
              <path
                d="M 388 107 C 384 120 390 130 382 142 C 377 151 378 160 378 168"
                fill="none"
                stroke="#85ADA5"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M 378 168 C 383 170 384 184 382 200 C 380 214 374 220 371 215 C 369 205 370 184 374 170 Z"
                fill="#85ADA5"
                stroke="#648B83"
                strokeWidth="0.9"
              />

              {/* Tigris & Euphrates Rivers (Mesopotamia) */}
              <path
                d="M 412 18 C 430 48 450 75 462 104 C 476 136 492 156 520 186 C 538 206 558 228 584 254"
                fill="none"
                stroke="#8FB4AC"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <path
                d="M 472 14 C 492 44 504 76 510 108 C 516 140 530 168 552 198 C 566 218 576 234 588 248"
                fill="none"
                stroke="#8FB4AC"
                strokeWidth="2.1"
                strokeLinecap="round"
              />

              {/* Hand-drawn Mountain Ranges */}
              <MountainRidge
                scale={1.05}
                peaks={[
                  [456, 26],
                  [474, 22],
                  [490, 29],
                  [468, 36],
                ]}
              />
              <MountainRidge
                scale={0.95}
                peaks={[
                  [228, 336],
                  [246, 326],
                  [262, 340],
                  [242, 352],
                ]}
              />
              <MountainRidge
                scale={0.78}
                peaks={[
                  [346, 128],
                  [354, 152],
                  [352, 178],
                  [346, 202],
                ]}
              />
              <MountainRidge
                scale={0.82}
                peaks={[
                  [422, 166],
                  [434, 178],
                ]}
              />

              {/* Cartographic Water & Region Labels */}
              <text
                x="112"
                y="92"
                fill="#4C726A"
                fontSize="13.5"
                fontStyle="italic"
                fontFamily="serif"
                letterSpacing="0.06em"
                opacity="0.88"
              >
                Great Sea
              </text>
              <text
                x="105"
                y="107"
                fill="#5E837B"
                fontSize="9.5"
                fontStyle="italic"
                fontFamily="serif"
                opacity="0.8"
              >
                (Mediterranean)
              </text>
              <text
                x="156"
                y="376"
                fill="#4E756D"
                fontSize="9.5"
                fontStyle="italic"
                fontFamily="serif"
                transform="rotate(72 156 376)"
                opacity="0.88"
              >
                Red Sea (Yam Suph)
              </text>
              <text
                x="238"
                y="310"
                fill="#7D684B"
                fontSize="9.5"
                fontStyle="italic"
                fontFamily="serif"
              >
                Sinai Peninsula
              </text>
              <text
                x="505"
                y="94"
                fill="#7D684B"
                fontSize="10"
                fontStyle="italic"
                fontFamily="serif"
              >
                Mesopotamia
              </text>
              <text
                x="442"
                y="265"
                fill="#8B7658"
                fontSize="9.5"
                fontStyle="italic"
                fontFamily="serif"
                opacity="0.78"
              >
                Arabian Desert
              </text>

              {/* Patriarchs Route (Ur -> Haran -> Canaan -> Egypt) */}
              <path
                d="M 540 216 Q 498 116 432 63 Q 388 108 372 144 Q 368 182 360 220 Q 230 222 96 216"
                stroke="#FAF4E4"
                strokeWidth="4"
                fill="none"
                opacity="0.55"
              />
              <path
                d="M 540 216 Q 498 116 432 63 Q 388 108 372 144 Q 368 182 360 220 Q 230 222 96 216"
                stroke="#285842"
                strokeWidth="2"
                strokeDasharray="5 4"
                fill="none"
                opacity="0.88"
              />

              {/* Exodus Route (Goshen -> Red Sea -> Sinai) */}
              <path
                d="M 96 216 C 122 232 144 242 156 247.5 C 174 256 188 272 216 306 C 232 324 248 338 258 351"
                stroke="#FAF4E4"
                strokeWidth="4.4"
                fill="none"
                opacity="0.6"
              />
              <path
                d="M 96 216 C 122 232 144 242 156 247.5 C 174 256 188 272 216 306 C 232 324 248 338 258 351"
                stroke="#8B3A2B"
                strokeWidth="2.4"
                strokeDasharray="6 4"
                fill="none"
                opacity="0.92"
              />
            </>
          ) : (
            <>
              {/* Mediterranean Sea Base (Roman World) */}
              <rect width={MAP_W} height={MAP_H} fill="url(#seaDepth)" />

              {/* Continental Landmasses: Southern Europe, Italy, Balkans/Greece, Anatolia, Levant, North Africa */}
              {/* Western & Southern Europe + Italy + Balkans/Greece + Anatolia + Levant */}
              <path
                d="M 0 0 L 600 0 L 600 450 L 455 450 C 468 418 486 382 492 345 C 498 310 500 268 494 242 C 472 246 438 242 406 238 C 378 234 352 246 334 242 C 324 226 322 198 334 176 C 344 156 332 142 308 144 C 292 146 286 164 278 184 C 270 202 274 222 266 236 C 254 242 246 252 242 264 C 232 272 220 266 218 252 C 216 236 206 212 196 188 C 186 164 166 138 144 128 C 148 158 148 188 134 214 C 126 226 116 224 114 210 C 110 184 96 154 78 128 C 56 96 34 84 0 88 Z"
                fill="url(#parchmentBase)"
                stroke="#769A92"
                strokeWidth="1.2"
              />
              {/* North Africa Coastline */}
              <path
                d="M 0 330 C 44 328 84 344 116 368 C 154 396 204 412 266 410 C 322 408 378 398 424 410 L 455 450 L 0 450 Z"
                fill="url(#parchmentBase)"
                stroke="#769A92"
                strokeWidth="1.2"
              />
              {/* Sicily, Crete, Cyprus & Aegean Islands */}
              <path
                d="M 94 224 L 116 220 L 112 240 L 92 234 Z"
                fill="url(#parchmentBase)"
                stroke="#769A92"
                strokeWidth="1"
              />
              <path
                d="M 248 312 C 272 308 302 312 316 320 C 298 326 266 326 246 318 Z"
                fill="url(#parchmentBase)"
                stroke="#769A92"
                strokeWidth="1"
              />
              <path
                d="M 432 284 C 448 278 466 276 474 282 C 462 292 444 294 430 290 Z"
                fill="url(#parchmentBase)"
                stroke="#769A92"
                strokeWidth="1"
              />

              {/* Subtle Mountain Ridges in Italy, Macedonia, Taurus & Lebanon */}
              <MountainRidge scale={0.75} peaks={[[98, 96], [110, 114]]} />
              <MountainRidge scale={0.75} peaks={[[254, 152], [268, 166]]} />
              <MountainRidge scale={0.82} peaks={[[392, 186], [420, 194], [452, 206]]} />
              <MountainRidge scale={0.75} peaks={[[522, 316], [514, 344]]} />

              {/* Sea & Region Typography */}
              <text
                x="155"
                y="356"
                fill="#4C726A"
                fontSize="13.5"
                fontStyle="italic"
                fontFamily="serif"
                letterSpacing="0.06em"
              >
                Mediterranean Sea
              </text>
              <text
                x="56"
                y="64"
                fill="#7D684B"
                fontSize="10.5"
                fontStyle="italic"
                fontFamily="serif"
              >
                Italia
              </text>
              <text
                x="218"
                y="114"
                fill="#7D684B"
                fontSize="10"
                fontStyle="italic"
                fontFamily="serif"
              >
                Macedonia &amp; Achaia
              </text>
              <text
                x="388"
                y="162"
                fill="#7D684B"
                fontSize="10.5"
                fontStyle="italic"
                fontFamily="serif"
              >
                Asia Minor
              </text>
              <text
                x="530"
                y="386"
                fill="#7D684B"
                fontSize="10"
                fontStyle="italic"
                fontFamily="serif"
              >
                Syria &amp; Judea
              </text>

              {/* Paul's Missionary & Roman Voyage Route */}
              <path
                d="M 504 351 L 540 297 L 504 234 Q 422 204 342 216 Q 304 170 282 139.5 Q 256 182 264 234 L 234 256.5 Q 165 248 108 135"
                stroke="#FAF4E4"
                strokeWidth="4.4"
                fill="none"
                opacity="0.62"
              />
              <path
                d="M 504 351 L 540 297 L 504 234 Q 422 204 342 216 Q 304 170 282 139.5 Q 256 182 264 234 L 234 256.5 Q 165 248 108 135"
                stroke="#8B3A2B"
                strokeWidth="2.4"
                strokeDasharray="6 4"
                fill="none"
                opacity="0.92"
              />
            </>
          )}

          {/* Compass Rose */}
          <CompassRose x={regionTab === 'near-east' ? 42 : 42} y={regionTab === 'near-east' ? 408 : 408} />

          {/* Interactive Engraved Map Pins */}
          {[...regionPins]
            .sort((a, b) => (a.id === activeLocation.id ? 1 : b.id === activeLocation.id ? -1 : 0))
            .map((loc) => {
              const isSelected = loc.id === activeLocation.id;
              const cx = (loc.xPercent / 100) * MAP_W;
              const cy = (loc.yPercent / 100) * MAP_H;
              const showLabel =
                regionTab === 'mediterranean' ||
                zoom >= 1.55 ||
                isSelected ||
                ALWAYS_LABELED_NEAR_EAST.has(loc.id);
              const labelBelow = LABEL_BELOW_IDS.has(loc.id);
              const shortLabel = isSelected
                ? loc.name
                : loc.name.split(' (')[0].replace(' Oasis', '').replace(' Crossing', '');

              return (
                <g
                  key={loc.id}
                  onClick={() => {
                    if (dragState.current.moved) return;
                    setActivePinId(loc.id);
                  }}
                  className="cursor-pointer group"
                  transform={`translate(${cx}, ${cy}) scale(${invScale})`}
                >
                  {/* Generous invisible hit area for mobile touch */}
                  <circle r="13" fill="transparent" />

                  {isSelected && (
                    <circle
                      r="14"
                      fill="#8B3A2B"
                      opacity="0.24"
                      className="animate-ping"
                    />
                  )}
                  <circle
                    r={isSelected ? '8.5' : '5.5'}
                    fill={isSelected ? '#8B3A2B' : '#285842'}
                    stroke="#FAF5E8"
                    strokeWidth="2"
                    filter="url(#pinShadow)"
                    className="transition-all"
                  />
                  <circle r={isSelected ? '2.6' : '1.9'} fill="#E4C28D" />

                  {showLabel && (
                    <text
                      x="0"
                      y={labelBelow ? (isSelected ? '19' : '14.5') : isSelected ? '-13.5' : '-9.5'}
                      textAnchor="middle"
                      fill={isSelected ? '#24221E' : '#3E3B35'}
                      stroke="#FAF5E8"
                      strokeWidth="3.6"
                      strokeLinejoin="round"
                      style={{ paintOrder: 'stroke' }}
                      fontSize={isSelected ? '11.5' : '9.2'}
                      fontWeight={isSelected ? '700' : '600'}
                      fontFamily="serif"
                      className="select-none"
                    >
                      {shortLabel}
                    </text>
                  )}
                </g>
              );
            })}

          {/* Subtle Paper Grain Overlay */}
          <rect
            width={MAP_W}
            height={MAP_H}
            fill="transparent"
            filter="url(#paperGrain)"
            pointerEvents="none"
          />

          {/* Engraved Double Cartographic Neatline Frame (in screen-view space) */}
          <g pointerEvents="none">
            <rect
              x={vbX + 5 * invScale}
              y={vbY + 5 * invScale}
              width={vbW - 10 * invScale}
              height={vbH - 10 * invScale}
              fill="none"
              stroke="#9C845D"
              strokeWidth={1.1 * invScale}
              opacity="0.7"
            />
            <rect
              x={vbX + 8.5 * invScale}
              y={vbY + 8.5 * invScale}
              width={vbW - 17 * invScale}
              height={vbH - 17 * invScale}
              fill="none"
              stroke="#B89F75"
              strokeWidth={0.6 * invScale}
              opacity="0.6"
            />
          </g>
        </svg>

        {/* Top-Right Interactive Zoom & Focus Controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => adjustZoom(0.55)}
            aria-label="Zoom in map"
            title="Zoom in"
            className="w-8 h-8 rounded-xl bg-[#FAF7F2]/92 hover:bg-[#FAF7F2] border border-[#D4C5A9] text-[#24221E] flex items-center justify-center shadow-xs cursor-pointer transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => adjustZoom(-0.55)}
            aria-label="Zoom out map"
            title="Zoom out"
            disabled={zoom <= 1}
            className="w-8 h-8 rounded-xl bg-[#FAF7F2]/92 hover:bg-[#FAF7F2] disabled:opacity-45 border border-[#D4C5A9] text-[#24221E] flex items-center justify-center shadow-xs cursor-pointer transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => focusLocation(activeLocation.id, 2.1)}
            aria-label="Center on selected landmark"
            title="Zoom to selected landmark"
            className="w-8 h-8 rounded-xl bg-[#FAF7F2]/92 hover:bg-[#FAF7F2] border border-[#D4C5A9] text-[#8B3A2B] flex items-center justify-center shadow-xs cursor-pointer transition-colors"
          >
            <Crosshair className="w-4 h-4" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={resetView}
              aria-label="Reset map zoom"
              title="Reset view"
              className="w-8 h-8 rounded-xl bg-[#24221E]/90 hover:bg-[#24221E] border border-[#24221E] text-[#FBF8F1] flex items-center justify-center shadow-xs cursor-pointer transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Legend Overlay at bottom-right */}
        <div className="absolute bottom-3 right-3 bg-[#FAF7F2]/92 backdrop-blur-xs px-2.5 py-2 rounded-xl border border-[#D4C5A9] text-[0.625rem] text-[#5B564D] space-y-1 shadow-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#285842] ring-1 ring-[#E4C28D]" />
            <span>Biblical Landmark</span>
          </div>
          {regionTab === 'near-east' ? (
            <>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-[#285842]" />
                <span>Patriarchs Route</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-[#8B3A2B]" />
                <span>Exodus Route</span>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 border-t-2 border-dashed border-[#8B3A2B]" />
              <span>Paul’s Gospel Route</span>
            </div>
          )}
        </div>
      </div>

      {/* Quick City Selector Pills (Helpful for tight clusters & accessibility) */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {regionPins.map((loc) => (
          <button
            key={loc.id}
            type="button"
            onClick={() => focusLocation(loc.id)}
            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
              activeLocation.id === loc.id
                ? 'bg-[#8B3A2B] text-white border-[#8B3A2B] shadow-xs'
                : 'bg-[#F3EFE6] text-[#666158] border-[#E5DFD5] hover:bg-[#EBE5DA]'
            }`}
          >
            {loc.name.split(' (')[0]}
          </button>
        ))}
      </div>

      {/* Selected Location Inspector Card */}
      <div className="bg-[#FAF7F2] rounded-3xl p-5 border border-[#E5DFD5] shadow-xs animate-fade-in">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E8E2D7] mb-3">
          <div>
            <div className="flex items-center gap-1 text-[0.6875rem] font-mono text-[#8B3A2B] font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>{activeLocation.era}</span>
            </div>
            <h3 className="text-xl font-serif font-bold text-[#2C2C2A] mt-0.5">
              {activeLocation.name}
            </h3>
            <p className="text-xs text-[#285842] font-hebrew font-medium">
              {activeLocation.ancientName}
            </p>
          </div>

          <button
            onClick={() => handleJumpToPassage(activeLocation.keyPassage)}
            className="px-3 py-1.5 rounded-xl bg-[#285842] hover:bg-[#1F4534] text-white text-xs font-medium flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Read Passage</span>
          </button>
        </div>

        {/* Modern Location badge */}
        <div className="text-xs text-[#6B6862] mb-3">
          <span className="font-semibold text-[#2C2C2A]">Modern Geography: </span>
          {activeLocation.modernLocation}
        </div>

        {/* Significance */}
        <p className="text-sm text-[#484642] leading-relaxed mb-4">
          {activeLocation.biblicalSignificance}
        </p>

        {/* Quick jump to passage button */}
        <div className="flex items-center justify-between text-xs pt-3 border-t border-[#E8E2D7]">
          <span className="text-[#76746E]">Key Scripture Reference:</span>
          <span className="font-bold text-[#2C2C2A]">{activeLocation.keyPassage}</span>
        </div>
      </div>
    </div>
  );
};
