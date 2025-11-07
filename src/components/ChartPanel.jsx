import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#00E5C2', '#FF6A3D']; // neon teal & orange
const inr = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(v || 0);

export default function ChartPanel({ income = 0, expense = 0 }) {
  const data = [
    { name: 'Income', value: Number(income || 0) },
    { name: 'Expense', value: Number(expense || 0) },
  ];

  return (
    <div className="w-full h-72">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            innerRadius={70}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
            nameKey="name"
            label={(d) => `${d.name}: ${inr(d.value)}`}
            labelLine={false}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="rgba(255,255,255,0.08)" />
            ))}
          </Pie>
          <Tooltip formatter={(v) => inr(v)} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
