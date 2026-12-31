'use client';
import {Chart as ChartJS,CategoryScale,LinearScale,PointElement,LineElement,Filler,Tooltip} from 'chart.js';
import {Line} from 'react-chartjs-2';
import {money} from '../lib/sample.mjs';

ChartJS.register(CategoryScale,LinearScale,PointElement,LineElement,Filler,Tooltip);

export default function Sparkline({history, compact: small = false, tone = '#6366f1'}) {
 if (history.length < 2) return <small className="text-xs text-slate-500">Price history will appear after more updates.</small>;
 const data = {
  labels: history.map(point => point.day),
  datasets: [{
   data: history.map(point => point.price),
   borderColor: tone,
   backgroundColor: context => {
    const {ctx, chartArea} = context.chart;
    if (!chartArea) return 'rgba(99,102,241,.08)';
    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    gradient.addColorStop(0, 'rgba(99,102,241,.28)');
    gradient.addColorStop(1, 'rgba(99,102,241,0)');
    return gradient;
   },
   fill: true, tension: 0.4, pointRadius: 0, pointHoverRadius: 5, pointHoverBackgroundColor: tone, borderWidth: small ? 2 : 2.5,
  }],
 };
 const options = {
  responsive: true, maintainAspectRatio: false, animation: false,
  interaction: {mode: 'index', intersect: false},
  plugins: {tooltip: {backgroundColor: '#0f172a', padding: 10, cornerRadius: 10, displayColors: false, callbacks: {label: context => money(context.parsed.y)}}},
  scales: {
   x: {display: !small, grid: {display: false}, border: {display: false}, ticks: {maxTicksLimit: 6, color: '#94a3b8', font: {size: 12}}},
   y: {display: !small, grid: {color: '#f1f5f9'}, border: {display: false}, ticks: {maxTicksLimit: 5, color: '#94a3b8', font: {size: 12}, callback: money}},
  },
 };
 return <div className={small ? 'chart compact' : 'chart'}><Line role="img" aria-label="Recorded price history" data={data} options={options}/></div>;
}
