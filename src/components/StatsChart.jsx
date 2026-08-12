import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { getMagnitudeColor } from '../utils/earthquakeUtils';

const BINS = [
  { range: '< 2', min: 0,  max: 2   },
  { range: '2-3', min: 2,  max: 3   },
  { range: '3-4', min: 3,  max: 4   },
  { range: '4-5', min: 4,  max: 5   },
  { range: '5-6', min: 5,  max: 6   },
  { range: '6-7', min: 6,  max: 7   },
  { range: '7+',  min: 7,  max: 999 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="text-xs bg-[#0d1224] border border-[#1a2444] rounded-lg px-3 py-2 shadow-xl">
      <div className="text-slate-400">M {label}</div>
      <div className="text-white font-semibold">{payload[0].value} sismos</div>
    </div>
  );
};

export default function StatsChart({ earthquakes }) {
  const data = BINS.map(({ range, min, max }) => ({
    range,
    count: earthquakes.filter(e => {
      const m = e.properties.mag ?? 0;
      return m >= min && m < max;
    }).length,
    color: getMagnitudeColor(Math.max(min, 0.5)),
  })).filter(d => d.count > 0);

  if (!data.length) return null;

  return (
    <div className="px-4 py-3 border-b border-[#1a2444] shrink-0">
      <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-3">
        Distribución por magnitud
      </div>
      <ResponsiveContainer width="100%" height={90}>
        <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: -22 }} barCategoryGap="20%">
          <XAxis
            dataKey="range"
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
