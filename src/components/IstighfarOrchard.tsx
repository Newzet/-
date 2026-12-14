import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, Compass, Droplets, Sparkles, Sprout, Trees } from 'lucide-react';
import { MILLION_TARGET } from '../data/dhikrContent';
import type { Translations } from '../i18n/translations';

interface IstighfarOrchardProps {
  t: Translations;
  dir: 'rtl' | 'ltr';
  totalIstighfar: number;
  onIncrement: (amount: number) => void;
}

const TOTAL_TREES = 1009; // 100, 200, 300, ..., 1000, 2000, ..., 1,000,000
const STEP_HEIGHT = 240;
const BOTTOM_PADDING = 210;
const TOP_PADDING = 200;
const TOTAL_CANVAS_HEIGHT = TOP_PADDING + TOTAL_TREES * STEP_HEIGHT + BOTTOM_PADDING;
const SPRING_ORIGIN_FROM_BOTTOM = 105;

function getMilestoneTarget(index: number): number {
  if (index < 10) return (index + 1) * 100;
  return (index - 8) * 1000;
}

function isMajorMilestone(target: number): boolean {
  return (
    target === 100 ||
    target === 500 ||
    target === 1000 ||
    target === 5000 ||
    target === 10000 ||
    target === 50000 ||
    target === 100000 ||
    target === 250000 ||
    target === 500000 ||
    target === 1000000
  );
}

function getTreeCenterFromBottom(index: number): number {
  return BOTTOM_PADDING + index * STEP_HEIGHT + STEP_HEIGHT * 0.5;
}

function getWateredCount(total: number): number {
  if (total < 1000) return Math.floor(total / 100);
  return Math.min(TOTAL_TREES, 9 + Math.floor(total / 1000));
}

function getWaterHeightFromBottom(total: number): number {
  if (total <= 0) return SPRING_ORIGIN_FROM_BOTTOM;

  if (total < 100) {
    const firstTreeY = getTreeCenterFromBottom(0);
    return SPRING_ORIGIN_FROM_BOTTOM + (total / 100) * (firstTreeY - SPRING_ORIGIN_FROM_BOTTOM);
  }

  if (total < 1000) {
    const hundreds = Math.floor(total / 100);
    const currentTreeIndex = hundreds - 1;
    const fraction = (total - hundreds * 100) / 100;
    return getTreeCenterFromBottom(currentTreeIndex) + fraction * STEP_HEIGHT;
  }

  if (total >= MILLION_TARGET) {
    return TOTAL_CANVAS_HEIGHT - TOP_PADDING + 36;
  }

  const thousands = Math.floor(total / 1000);
  const currentTreeIndex = thousands + 8;
  const fraction = (total - thousands * 1000) / 1000;
  return getTreeCenterFromBottom(currentTreeIndex) + fraction * STEP_HEIGHT;
}

function getIndexForMilestoneValue(value: number): number {
  if (value <= 1000) {
    return Math.max(0, Math.min(9, Math.floor(value / 100) - 1));
  }
  return Math.min(TOTAL_TREES - 1, Math.floor(value / 1000) + 8);
}

interface TreeArtworkProps {
  watered: boolean;
  isMajor: boolean;
  isNextTarget: boolean;
}

const TreeArtwork: React.FC<TreeArtworkProps> = ({ watered, isMajor, isNextTarget }) => {
  if (watered) {
    return (
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-visible"
      >
        {/* Lush Grass Mound & Water Pool */}
        <ellipse
          cx="60"
          cy="107"
          rx="36"
          ry="9"
          className="fill-[#14B8A6]/25 dark:fill-[#14B8A6]/30"
        />
        <ellipse
          cx="60"
          cy="105"
          rx="27"
          ry="6"
          className="fill-[#2E8B6E] dark:fill-[#1F6F54]"
        />

        {/* Trunk & Roots */}
        <path
          d="M54 105 C55 90, 56 76, 56 64 L64 64 C64 76, 65 90, 66 105 Z"
          className="fill-[#6B4423] dark:fill-[#7C522E]"
        />
        <path
          d="M57 74 L43 60 M63 72 L77 58"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="stroke-[#6B4423] dark:stroke-[#7C522E]"
        />

        {/* Blooming Canopy */}
        <g className="animate-canopy-sway">
          <circle cx="60" cy="46" r={isMajor ? 28 : 25} className="fill-[#0F4D3D] dark:fill-[#16654E]" />
          <circle cx="40" cy="54" r="19" className="fill-[#1D7A5F] dark:fill-[#228B6B]" />
          <circle cx="80" cy="54" r="19" className="fill-[#1D7A5F] dark:fill-[#228B6B]" />
          <circle cx="60" cy="34" r="20" className="fill-[#2E9E7B] dark:fill-[#2E9E7B]" />
          <circle cx="49" cy="46" r="14" className="fill-[#34B58D]/80" />
          <circle cx="71" cy="46" r="14" className="fill-[#34B58D]/80" />

          {/* White & Gold Blossoms */}
          <circle cx="44" cy="44" r="3.4" className="fill-[#FFFDF5]" />
          <circle cx="44" cy="44" r="1.4" className="fill-[#DFB872]" />

          <circle cx="63" cy="26" r="3.8" className="fill-[#FFFDF5]" />
          <circle cx="63" cy="26" r="1.5" className="fill-[#C69749]" />

          <circle cx="77" cy="47" r="3.5" className="fill-[#FFFDF5]" />
          <circle cx="77" cy="47" r="1.4" className="fill-[#DFB872]" />

          <circle cx="54" cy="57" r="3.2" className="fill-[#FFFDF5]" />
          <circle cx="54" cy="57" r="1.3" className="fill-[#C69749]" />

          <circle cx="34" cy="57" r="3" className="fill-[#FFFDF5]" />
          <circle cx="34" cy="57" r="1.2" className="fill-[#DFB872]" />

          {isMajor && (
            <>
              <circle cx="60" cy="42" r="4.2" className="fill-[#FCE79C]" />
              <circle cx="70" cy="34" r="3.3" className="fill-[#FCE79C]" />
              <circle cx="50" cy="31" r="3.3" className="fill-[#FCE79C]" />
            </>
          )}
        </g>
      </svg>
    );
  }

  // Withered / Dry / Leafless State
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-visible"
    >
      {/* Parched Cracked Earth */}
      <ellipse
        cx="60"
        cy="106"
        rx="30"
        ry="6.5"
        className={
          isNextTarget
            ? 'fill-[#C7B49A] dark:fill-[#3D352B]'
            : 'fill-[#C9BFB0] dark:fill-[#2C2A25]'
        }
      />
      <path
        d="M44 106 L51 104 L55 107 M66 105 L72 107 L77 104"
        fill="none"
        strokeWidth="1.2"
        className="stroke-[#8B7B67] dark:stroke-[#564B3F]"
      />

      {/* Bare Twisted Trunk & Skeletal Branches */}
      <path
        d="M55 105 C56 91, 58 80, 56 66 L52 50 M59 105 C60 90, 62 78, 64 65 L69 47"
        fill="none"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-[#7D6D5C] dark:stroke-[#6D6052]"
      />
      <path
        d="M57 78 L42 63 L33 58 M62 73 L79 60 L87 54 M54 55 L46 40 L40 35 M66 53 L76 38 L83 34 M60 66 L60 44 L58 32"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-[#7D6D5C] dark:stroke-[#6D6052]"
      />
      <path
        d="M42 63 L40 53 M79 60 L82 49 M60 44 L67 36"
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="stroke-[#8E7D6B] dark:stroke-[#5B5044]"
      />

      {/* Fallen Dry Leaves on Ground */}
      <ellipse cx="38" cy="106" rx="3.4" ry="1.6" transform="rotate(-18 38 106)" className="fill-[#B5834B]/80" />
      <ellipse cx="48" cy="109" rx="3" ry="1.4" transform="rotate(14 48 109)" className="fill-[#9E6E3B]/75" />
      <ellipse cx="75" cy="107" rx="3.5" ry="1.5" transform="rotate(-10 75 107)" className="fill-[#B5834B]/80" />
      <ellipse cx="83" cy="104" rx="2.6" ry="1.3" transform="rotate(24 83 104)" className="fill-[#9E6E3B]/70" />
    </svg>
  );
};

export const IstighfarOrchard: React.FC<IstighfarOrchardProps> = ({
  t,
  dir,
  totalIstighfar,
  onIncrement,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState<number>(
    Math.max(0, TOTAL_CANVAS_HEIGHT - 560)
  );
  const [viewportHeight, setViewportHeight] = useState<number>(560);
  const [tapScale, setTapScale] = useState<boolean>(false);
  const hasInitializedScroll = useRef<boolean>(false);

  const wateredCount = getWateredCount(totalIstighfar);
  const waterHeightFromBottom = getWaterHeightFromBottom(totalIstighfar);
  const waterTopPx = TOTAL_CANVAS_HEIGHT - waterHeightFromBottom;

  const nextTreeIndex = wateredCount < TOTAL_TREES ? wateredCount : null;
  const nextTreeTarget = nextTreeIndex !== null ? getMilestoneTarget(nextTreeIndex) : MILLION_TARGET;
  const remainingToNext = Math.max(0, nextTreeTarget - totalIstighfar);

  const scrollToCanvasY = useCallback(
    (targetFromTop: number, behavior: ScrollBehavior = 'smooth') => {
      const container = scrollContainerRef.current;
      if (!container) return;
      const maxScroll = Math.max(0, TOTAL_CANVAS_HEIGHT - container.clientHeight);
      const centered = Math.min(maxScroll, Math.max(0, targetFromTop - container.clientHeight * 0.55));
      container.scrollTo({ top: centered, behavior });
    },
    []
  );

  const scrollToRiverHead = useCallback(
    (behavior: ScrollBehavior = 'smooth') => {
      scrollToCanvasY(waterTopPx, behavior);
    },
    [scrollToCanvasY, waterTopPx]
  );

  // Measure viewport and position initially at the river crest
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const updateSize = () => {
      setViewportHeight(container.clientHeight || 560);
    };
    updateSize();

    if (!hasInitializedScroll.current) {
      hasInitializedScroll.current = true;
      const initialTarget = Math.max(
        0,
        Math.min(
          TOTAL_CANVAS_HEIGHT - (container.clientHeight || 560),
          waterTopPx - (container.clientHeight || 560) * 0.58
        )
      );
      container.scrollTop = initialTarget;
      setScrollTop(initialTarget);
    }

    const observer = new ResizeObserver(updateSize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [waterTopPx]);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    setScrollTop(container.scrollTop);
  };

  const handleTapInOrchard = () => {
    setTapScale(true);
    onIncrement(1);
    window.setTimeout(() => setTapScale(false), 110);

    // If user is currently viewing near the river crest, keep crest comfortably in frame as it climbs
    const container = scrollContainerRef.current;
    if (container) {
      const crestDistanceFromTopInView = waterTopPx - container.scrollTop;
      if (crestDistanceFromTopInView > -80 && crestDistanceFromTopInView < container.clientHeight + 80) {
        const idealScroll = Math.max(0, waterTopPx - container.clientHeight * 0.58);
        if (idealScroll < container.scrollTop) {
          container.scrollTo({ top: idealScroll, behavior: 'smooth' });
        }
      }
    }
  };

  // Virtualized visible range of tree indices [0..1001]
  const visibleIndices = useMemo(() => {
    const buffer = STEP_HEIGHT * 4;
    const viewTop = Math.max(0, scrollTop - buffer);
    const viewBottom = Math.min(TOTAL_CANVAS_HEIGHT, scrollTop + viewportHeight + buffer);

    // Convert canvas top/bottom into distance from bottom of orchard
    const minFromBottom = TOTAL_CANVAS_HEIGHT - viewBottom;
    const maxFromBottom = TOTAL_CANVAS_HEIGHT - viewTop;

    const firstIdx = Math.max(
      0,
      Math.floor((minFromBottom - BOTTOM_PADDING) / STEP_HEIGHT)
    );
    const lastIdx = Math.min(
      TOTAL_TREES - 1,
      Math.ceil((maxFromBottom - BOTTOM_PADDING) / STEP_HEIGHT)
    );

    const indices: number[] = [];
    for (let idx = firstIdx; idx <= lastIdx; idx++) {
      indices.push(idx);
    }
    return indices;
  }, [scrollTop, viewportHeight]);

  const quickJumpTargets = [
    { label: '100', value: 100 },
    { label: '1K', value: 1000 },
    { label: '10K', value: 10000 },
    { label: '50K', value: 50000 },
    { label: '100K', value: 100000 },
    { label: '500K', value: 500000 },
    { label: '1M', value: 1000000 },
  ];

  const handleJumpToValue = (val: number) => {
    const idx = getIndexForMilestoneValue(val);
    const treeY = TOTAL_CANVAS_HEIGHT - getTreeCenterFromBottom(idx);
    scrollToCanvasY(treeY, 'smooth');
  };

  const scrollToSpring = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTo({ top: TOTAL_CANVAS_HEIGHT, behavior: 'smooth' });
  };

  const scrollToSummit = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextTreeProgressPct = useMemo(() => {
    if (nextTreeIndex === null) return 100;
    const prevTarget = nextTreeIndex === 0 ? 0 : getMilestoneTarget(nextTreeIndex - 1);
    const span = Math.max(1, nextTreeTarget - prevTarget);
    return Math.min(100, Math.max(0, Math.round(((totalIstighfar - prevTarget) / span) * 100)));
  }, [nextTreeIndex, nextTreeTarget, totalIstighfar]);

  return (
    <section className="space-y-4">
      {/* Orchard HUD Header & Quick Controls */}
      <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111C18] dark:text-[#EDF3F0] flex items-center gap-2">
              <Trees className="w-5 h-5 text-[#0F4D3D] dark:text-[#6EE7B7] shrink-0" />
              <span>{t.orchardTitle}</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#52655E] dark:text-[#98ADA5]">
              {t.orchardSubtitle}
            </p>
          </div>

          {/* Primary Navigation Actions for the Long Orchard */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToRiverHead('smooth')}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <Droplets className="w-4 h-4" />
              <span>{t.orchardJumpToRiver}</span>
            </button>

            <button
              type="button"
              onClick={scrollToSpring}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors whitespace-nowrap shrink-0"
            >
              <Sprout className="w-4 h-4 text-[#0F4D3D] dark:text-[#6EE7B7]" />
              <span>{t.orchardJumpToStart}</span>
            </button>

            <button
              type="button"
              onClick={scrollToSummit}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowUp className="w-4 h-4 text-[#C69749] dark:text-[#DFB872]" />
              <span>{t.orchardJumpToMillion}</span>
            </button>
          </div>
        </div>

        {/* Clean Metadata Row + Quick Milestone Explorer */}
        <div className="pt-3 border-t border-[#E2E7E4] dark:border-[#1D2F28] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#52655E] dark:text-[#98ADA5] tabular-nums">
            <span>
              {t.orchardWateredCount}:{' '}
              <strong className="font-mono-num text-[#0F4D3D] dark:text-[#6EE7B7]">
                {wateredCount.toLocaleString()} / {TOTAL_TREES.toLocaleString()}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {nextTreeIndex !== null ? (
                <>
                  {t.orchardNextTree}:{' '}
                  <strong className="font-mono-num text-[#111C18] dark:text-[#EDF3F0]">
                    {nextTreeTarget.toLocaleString()}
                  </strong>{' '}
                  ({remainingToNext.toLocaleString()} {t.orchardRemainingToWater})
                </>
              ) : (
                <strong className="text-[#0F4D3D] dark:text-[#6EE7B7]">{t.orchardAllWatered}</strong>
              )}
            </span>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
            <Compass className="w-3.5 h-3.5 text-[#52655E] dark:text-[#98ADA5] shrink-0 me-1" />
            {quickJumpTargets.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => handleJumpToValue(item.value)}
                className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-mono-num font-semibold text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Long Scrollable Orchard Viewport (Bottom Spring -> Upward River -> 1,000,000 Summit) */}
      <div className="relative rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] overflow-hidden bg-gradient-to-b from-[#EDF5F0] via-[#F4F6F1] to-[#E6EFE9] dark:from-[#09130F] dark:via-[#0D1914] dark:to-[#0A1410]">
        {/* Subtle Scroll Up Direction Cue */}
        <div className="pointer-events-none sticky top-0 z-20 flex items-center justify-center py-2 bg-gradient-to-b from-[#EDF5F0]/90 dark:from-[#09130F]/90 to-transparent">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#52655E] dark:text-[#98ADA5]">
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{t.orchardScrollUpHint}</span>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="h-[60vh] min-h-[440px] max-h-[680px] overflow-y-auto relative scroll-smooth"
        >
          <div
            className="relative w-full max-w-4xl mx-auto"
            style={{ height: `${TOTAL_CANVAS_HEIGHT}px` }}
          >
            {/* Top Summit Banner (1,000,000 Crown) */}
            <div
              className="absolute inset-x-4 top-6 flex flex-col items-center text-center"
              style={{ height: `${TOP_PADDING - 32}px` }}
            >
              <div className="rounded-2xl border border-[#C69749]/60 bg-white/90 dark:bg-[#111C18]/90 px-5 py-4 max-w-md shadow-sm">
                <div className="text-xs font-semibold text-[#C69749] dark:text-[#DFB872] font-mono-num tabular-nums">
                  1,000,000 {t.orchardIstighfarUnit}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#111C18] dark:text-[#EDF3F0] mt-1">
                  {t.orchardCrownLabel}
                </h3>
              </div>
            </div>

            {/* Virtualized Milestone Segments (River Bend + Irrigation Channel + Tree) */}
            {visibleIndices.map((index) => {
              const target = getMilestoneTarget(index);
              const isWatered = totalIstighfar >= target;
              const isNext = nextTreeIndex === index;
              const isMajor = isMajorMilestone(target);

              const bandTop = TOTAL_CANVAS_HEIGHT - BOTTOM_PADDING - (index + 1) * STEP_HEIGHT;
              const bandBottomFromBottom = BOTTOM_PADDING + index * STEP_HEIGHT;
              const fillRatio = Math.max(
                0,
                Math.min(1, (waterHeightFromBottom - bandBottomFromBottom) / STEP_HEIGHT)
              );

              // Even indices curve slightly right & place tree on right; odd indices mirror left
              const isRightBank = index % 2 === 0;
              const curveApexX = isRightBank ? 122 : 58;
              const riverPathD = `M 90 0 C 90 60, ${curveApexX} 60, ${curveApexX} 120 C ${curveApexX} 180, 90 180, 90 240`;
              const clipId = `river-fill-${index}`;
              const clipRectY = 240 * (1 - fillRatio);
              const clipRectHeight = 240 * fillRatio;

              // Side channel connects river apex (x=122 or 58, y=120) to outer edge toward the tree
              const channelPathD = isRightBank
                ? 'M 122 120 Q 152 120, 178 120'
                : 'M 58 120 Q 28 120, 2 120';

              return (
                <div
                  key={index}
                  className="absolute inset-x-0"
                  style={{ top: `${bandTop}px`, height: `${STEP_HEIGHT}px` }}
                >
                  {/* Central Winding River Band (Centered regardless of RTL/LTR) */}
                  <div
                    dir="ltr"
                    className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[180px]"
                  >
                    <svg viewBox="0 0 180 240" className="w-full h-full overflow-visible">
                      <defs>
                        <clipPath id={clipId}>
                          <rect x="0" y={clipRectY} width="180" height={clipRectHeight} />
                        </clipPath>
                      </defs>

                      {/* Dry Riverbed & Soil Banks */}
                      <path
                        d={riverPathD}
                        fill="none"
                        strokeWidth="36"
                        strokeLinecap="round"
                        className="stroke-[#DCD3C4] dark:stroke-[#1B2620]"
                      />
                      <path
                        d={riverPathD}
                        fill="none"
                        strokeWidth="26"
                        strokeLinecap="round"
                        className="stroke-[#EAE3D5] dark:stroke-[#141E19]"
                      />

                      {/* Side Irrigation Channel (Dry State) */}
                      <path
                        d={channelPathD}
                        fill="none"
                        strokeWidth="12"
                        strokeLinecap="round"
                        className="stroke-[#DCD3C4] dark:stroke-[#1B2620]"
                      />
                      <path
                        d={channelPathD}
                        fill="none"
                        strokeWidth="7"
                        strokeLinecap="round"
                        className="stroke-[#EAE3D5] dark:stroke-[#141E19]"
                      />

                      {/* Filled Flowing River Water (Rises upward from bottom) */}
                      {fillRatio > 0 && (
                        <g clipPath={`url(#${clipId})`}>
                          <path
                            d={riverPathD}
                            fill="none"
                            strokeWidth="26"
                            strokeLinecap="round"
                            className="stroke-[#0D9488] dark:stroke-[#0F766E]"
                          />
                          <path
                            d={riverPathD}
                            fill="none"
                            strokeWidth="14"
                            strokeLinecap="round"
                            className="stroke-[#2DD4BF]/45 dark:stroke-[#2DD4BF]/35"
                          />
                          <path
                            d={riverPathD}
                            fill="none"
                            strokeWidth="3"
                            strokeDasharray="10 14"
                            strokeLinecap="round"
                            className="stroke-[#CCFBF1]/80 animate-river-flow"
                          />
                        </g>
                      )}

                      {/* Side Irrigation Channel Filled with Living Water when Reached */}
                      {isWatered && (
                        <>
                          <path
                            d={channelPathD}
                            fill="none"
                            strokeWidth="8"
                            strokeLinecap="round"
                            className="stroke-[#14B8A6] dark:stroke-[#0D9488]"
                          />
                          <path
                            d={channelPathD}
                            fill="none"
                            strokeWidth="2.5"
                            strokeDasharray="6 8"
                            strokeLinecap="round"
                            className="stroke-[#CCFBF1]/85"
                          />
                        </>
                      )}
                    </svg>
                  </div>

                  {/* Alternating Bank Tree + Plaque */}
                  <div
                    dir="ltr"
                    className={`absolute inset-y-0 flex items-center ${
                      isRightBank
                        ? 'left-1/2 pl-[46px] sm:pl-[76px] right-2 sm:right-6 justify-start'
                        : 'right-1/2 pr-[46px] sm:pr-[76px] left-2 sm:left-6 justify-end'
                    }`}
                  >
                    <div
                      dir={dir}
                      className={`flex items-center gap-2 sm:gap-3.5 rounded-2xl border px-3 py-2.5 sm:px-4 sm:py-3 transition-colors max-w-[260px] sm:max-w-[320px] ${
                        isWatered
                          ? 'bg-white/95 dark:bg-[#111C18]/95 border-[#2E8B6E]/60 dark:border-[#2E8B6E]/70 shadow-sm'
                          : isNext
                          ? 'bg-white/90 dark:bg-[#111C18]/90 border-[#C69749] dark:border-[#DFB872]'
                          : 'bg-[#F8F6F0]/85 dark:bg-[#121916]/85 border-[#DCD6C9] dark:border-[#1E2A24]'
                      }`}
                    >
                      <TreeArtwork
                        watered={isWatered}
                        isMajor={isMajor}
                        isNextTarget={isNext}
                      />

                      <div className="min-w-0 space-y-1">
                        <div className="text-xs font-semibold text-[#52655E] dark:text-[#98ADA5]">
                          {t.orchardTreePrefix}
                        </div>
                        <div
                          className={`font-mono-num text-base sm:text-lg font-bold tabular-nums leading-tight ${
                            isWatered
                              ? 'text-[#0F4D3D] dark:text-[#6EE7B7]'
                              : 'text-[#5A5045] dark:text-[#A49B8E]'
                          }`}
                        >
                          {target.toLocaleString()}
                        </div>
                        <div className="text-[11px] font-medium text-[#52655E] dark:text-[#98ADA5]">
                          {t.orchardIstighfarUnit}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Live River Water Crest Marker */}
            <div
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-10 flex items-center justify-center"
              style={{ top: `${Math.max(TOP_PADDING, Math.min(TOTAL_CANVAS_HEIGHT - 60, waterTopPx)) - 14}px` }}
            >
              <div className="flex items-center gap-1.5 rounded-xl border border-[#14B8A6] bg-[#0F4D3D] dark:bg-[#115E59] text-white px-2.5 py-1 text-[11px] font-mono-num font-bold shadow-sm tabular-nums whitespace-nowrap">
                <Droplets className="w-3.5 h-3.5 text-[#5EEAD4]" />
                <span>{totalIstighfar.toLocaleString()}</span>
              </div>
            </div>

            {/* Bottom Wellspring (0 Istighfar Origin) */}
            <div
              className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end pb-5"
              style={{ height: `${BOTTOM_PADDING}px` }}
            >
              {/* Connecting water channel from spring basin up to first tree band */}
              <div
                dir="ltr"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[180px] h-[115px]"
              >
                <svg viewBox="0 0 180 115" className="w-full h-full overflow-visible">
                  <path
                    d="M 90 115 L 90 0"
                    fill="none"
                    strokeWidth="36"
                    className="stroke-[#DCD3C4] dark:stroke-[#1B2620]"
                  />
                  <path
                    d="M 90 115 L 90 0"
                    fill="none"
                    strokeWidth="26"
                    className="stroke-[#0D9488] dark:stroke-[#0F766E]"
                  />
                  <path
                    d="M 90 115 L 90 0"
                    fill="none"
                    strokeWidth="3"
                    strokeDasharray="10 14"
                    className="stroke-[#CCFBF1]/85 animate-river-flow"
                  />
                </svg>
              </div>

              <div className="relative z-10 rounded-2xl border border-[#14B8A6]/60 bg-white/95 dark:bg-[#111C18]/95 px-5 py-3.5 text-center max-w-sm shadow-sm">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488] dark:text-[#5EEAD4]">
                  <Droplets className="w-4 h-4" />
                  <span>{t.orchardSpringLabel}</span>
                </div>
                <p className="text-xs text-[#52655E] dark:text-[#98ADA5] mt-1">
                  {t.orchardSpringSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Watering Action Bar right inside Orchard */}
      <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:flex-1 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#52655E] dark:text-[#98ADA5] tabular-nums">
            <span>
              {t.orchardNextTree}: {nextTreeTarget.toLocaleString()} {t.orchardIstighfarUnit}
            </span>
            <span className="font-mono-num text-[#0F4D3D] dark:text-[#6EE7B7]">
              {nextTreeProgressPct}%
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#EEF2F0] dark:bg-[#172620] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0D9488] dark:bg-[#14B8A6] transition-all duration-200"
              style={{ width: `${nextTreeProgressPct}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleTapInOrchard}
          style={{
            transform: tapScale ? 'scale(0.96)' : 'scale(1)',
            transition: 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white font-sacred text-lg font-bold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#F5E6B8]" />
          <span>أستغفر الله</span>
        </button>
      </div>
    </section>
  );
};
