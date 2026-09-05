import Link from 'next/link';
import { ArrowUpRight, CalendarDays, ChevronRight, MapPin } from 'lucide-react';
import { days } from './itinerary';

export default function Home() {
  return <main className="min-h-dvh overflow-hidden bg-[#f7f7f2] text-[#183540]">
    <section className="hero relative overflow-hidden px-5 pb-16 pt-8 sm:px-8"><div className="mx-auto max-w-5xl">
      <div className="flex items-center justify-between text-sm font-semibold text-white/80"><span className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 backdrop-blur">2026 · OKINAWA</span><span>10.01 — 10.04</span></div>
      <div className="mt-14 max-w-xl"><p className="text-sm font-medium tracking-[0.22em] text-[#b9f0e1]">JESSICA&apos;S TRAVEL NOTES</p><h1 className="mt-3 text-5xl font-black leading-[0.95] tracking-[-0.06em] text-white sm:text-6xl">沖繩的<br />四天三夜</h1><p className="mt-5 max-w-sm text-base leading-7 text-white/82">把航班、訂位、集合時間和導航都放在口袋裡。出發時只要打開這一頁。</p></div>
      <div className="mt-10 flex items-center gap-2 text-sm font-medium text-white/90"><MapPin className="size-4" /> 那霸 · 北谷 · 瀨長島</div>
    </div></section>
    <section className="relative -mt-7 px-4 pb-10 sm:px-8"><div className="mx-auto max-w-5xl">
      <div className="mb-4 flex items-end justify-between px-1"><div><p className="eyebrow">ITINERARY</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight">選擇旅行日</h2></div><CalendarDays className="mb-1 size-5 text-[#4d8b83]" /></div>
      <div className="grid gap-3 md:grid-cols-2">{days.map((day) => <Link key={day.id} href={`/day/${day.id}`} className="day-card group"><div className={`day-number ${day.accent}`}>{day.id}</div><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#4f6f76]">{day.date} · {day.weekday}</p><h3 className="mt-1 text-xl font-extrabold tracking-tight">{day.title}</h3><p className="mt-2 truncate text-sm text-[#668087]">{day.summary}</p></div><ChevronRight className="size-5 shrink-0 text-[#80a6a5] transition-transform group-hover:translate-x-1" /></Link>)}</div>
      <div className="mt-7 rounded-3xl bg-[#e1f0e8] p-5 text-[#2c655e]"><p className="flex items-center gap-2 text-sm font-bold"><ArrowUpRight className="size-4" /> 使用小提醒</p><p className="mt-2 text-sm leading-6">點進每天行程後，按「開啟地圖」就能直接用 Google Maps 導航。10/3 北部行程已保留 KKday A、B 兩個方案。</p></div>
    </div></section>
  </main>;
}
