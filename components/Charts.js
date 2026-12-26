'use client';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
const colors = ['#065f46', '#10b981', '#f59e0b', '#3b82f6', '#ef4444', '#8b5cf6', '#14b8a6', '#64748b', '#ec4899'];
const Box = ({ title, children }) => <div className="rounded-xl bg-white p-3 shadow"><h2 className="font-bold">{title}</h2><ResponsiveContainer width="100%" height={240}>{children}</ResponsiveContainer></div>;
export function Bars({ title, data, keys }) {
  return <Box title={title}><BarChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="_id" /><YAxis /><Tooltip /><Legend />{keys.map((k, i) => <Bar key={k} dataKey={k} fill={colors[i]} />)}</BarChart></Box>;
}
export function Donut({ title, data, k }) {
  return <Box title={title}><PieChart><Pie data={data} dataKey={k} nameKey="_id" innerRadius={45}>{data.map((d, i) => <Cell key={d._id} fill={colors[i % colors.length]} />)}</Pie><Tooltip /><Legend /></PieChart></Box>;
}
