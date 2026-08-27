import React, { useState } from 'react';
import { PriceHistoryPoint } from '../types';
import { formatINR } from '../lib/utils';
import { TrendingDown, Calendar, AlertCircle } from 'lucide-react';

interface PriceHistoryChartProps {
  history: PriceHistoryPoint[];
  currentPrice: number;
  mrp: number;
}

export const PriceHistoryChart: React.FC<PriceHistoryChartProps> = ({ history, currentPrice, mrp }) => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [hoveredPoint, setHoveredPoint] = useState<PriceHistoryPoint | null>(null);

  if (!history || history.length === 0) {
    return (
      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
        <AlertCircle className="w-6 h-6 mx-auto mb-2 text-slate-400" />
        No historical price records available for this listing yet.
      </div>
    );
  }

  // Filter based on range
  const now = new Date().getTime();
  const rangeDays = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
  const filteredHistory = history.filter((pt) => {
    const ptTime = new Date(pt.checkedAt).getTime();
    return now - ptTime <= rangeDays * 24 * 60 * 60 * 1000 + 24 * 60 * 60 * 1000;
  });

  const displayPoints = filteredHistory.length > 0 ? filteredHistory : history;

  const prices = displayPoints.map((p) => p.price);
  const minPrice = Math.min(...prices, currentPrice);
  const maxPrice = Math.max(...prices, mrp);
  const priceRangeSpan = maxPrice - minPrice || 1;

  // Chart dimensions for SVG
  const width = 650;
  const height = 220;
  const paddingX = 40;
  const paddingY = 30;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  // Calculate coordinates
  const pointsWithCoords = displayPoints.map((pt, index) => {
    const x =
      displayPoints.length === 1
        ? width / 2
        : paddingX + (index / (displayPoints.length - 1)) * chartWidth;
    const y =
      paddingY +
      chartHeight -
      ((pt.price - minPrice) / priceRangeSpan) * chartHeight;
    return { ...pt, x, y };
  });

  const pathD = pointsWithCoords.reduce((acc, curr, idx) => {
    return idx === 0 ? `M ${curr.x} ${curr.y}` : `${acc} L ${curr.x} ${curr.y}`;
  }, '');

  const areaD =
    pointsWithCoords.length > 0
      ? `${pathD} L ${pointsWithCoords[pointsWithCoords.length - 1].x} ${height - paddingY} L ${pointsWithCoords[0].x} ${height - paddingY} Z`
      : '';

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/80 p-5 sm:p-7 shadow-lg shadow-slate-200/40">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Price History</h3>
          </div>
          <p className="text-xs text-slate-500">
            Real tracked marketplace price changes over time
          </p>
        </div>

        {/* Time Filter Pills */}
        <div className="flex items-center bg-white/60 backdrop-blur-xs p-1 rounded-full border border-white/80 gap-1 self-start sm:self-auto shadow-2xs">
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={`px-3.5 py-1 text-xs font-semibold rounded-full transition-colors ${
                timeRange === r
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Summary Strip */}
      <div className="grid grid-cols-3 gap-3 mb-6 p-3.5 bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 text-center shadow-xs">
        <div>
          <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Current</div>
          <div className="text-sm sm:text-base font-bold text-slate-900">{formatINR(currentPrice)}</div>
        </div>
        <div>
          <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Lowest Tracked</div>
          <div className="text-sm sm:text-base font-bold text-emerald-600">{formatINR(minPrice)}</div>
        </div>
        <div>
          <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Maximum MRP</div>
          <div className="text-sm sm:text-base font-bold text-slate-500">{formatINR(mrp)}</div>
        </div>
      </div>

      {/* Interactive SVG Chart */}
      <div className="relative w-full overflow-x-auto no-scrollbar">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[500px] overflow-visible"
        >
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line
            x1={paddingX}
            y1={paddingY}
            x2={width - paddingX}
            y2={paddingY}
            stroke="#e2e8f0"
            strokeDasharray="4 4"
          />
          <line
            x1={paddingX}
            y1={paddingY + chartHeight / 2}
            x2={width - paddingX}
            y2={paddingY + chartHeight / 2}
            stroke="#e2e8f0"
            strokeDasharray="4 4"
          />
          <line
            x1={paddingX}
            y1={height - paddingY}
            x2={width - paddingX}
            y2={height - paddingY}
            stroke="#cbd5e1"
          />

          {/* Area Fill */}
          <path d={areaD} fill="url(#priceGradient)" />

          {/* Line Path */}
          <path
            d={pathD}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Data Points */}
          {pointsWithCoords.map((pt, idx) => {
            const isLowest = pt.price === minPrice;
            const isLatest = idx === pointsWithCoords.length - 1;

            return (
              <g key={pt.id} className="cursor-pointer">
                {/* Outer Glow Ring for significant points */}
                {(isLowest || isLatest) && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="9"
                    className="fill-blue-500/20 animate-ping"
                  />
                )}

                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="6"
                  className={`${
                    isLowest
                      ? 'fill-emerald-500 stroke-white'
                      : 'fill-blue-600 stroke-white'
                  } stroke-2 hover:r-8 transition-all`}
                  onMouseEnter={() => setHoveredPoint(pt)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />

                {/* Point Label for Selected / Lowest */}
                <text
                  x={pt.x}
                  y={pt.y - 12}
                  textAnchor="middle"
                  className="text-[11px] font-bold fill-slate-800"
                >
                  {formatINR(pt.price)}
                </text>

                {/* Date Label on X Axis */}
                <text
                  x={pt.x}
                  y={height - 10}
                  textAnchor="middle"
                  className="text-[10px] fill-slate-400 font-medium"
                >
                  {new Date(pt.checkedAt).toLocaleDateString('en-IN', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Hover Info tooltip display */}
      {hoveredPoint && (
        <div className="mt-3 p-3.5 bg-slate-900/90 backdrop-blur-md text-white rounded-2xl text-xs flex items-center justify-between animate-in fade-in duration-200 border border-slate-800 shadow-lg">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span>
              Recorded on {new Date(hoveredPoint.checkedAt).toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          <div className="font-bold text-emerald-400">
            {formatINR(hoveredPoint.price)} {hoveredPoint.note ? `• ${hoveredPoint.note}` : ''}
          </div>
        </div>
      )}
    </div>
  );
};
