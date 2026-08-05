import React, { useState } from "react";

const navItems = [
  { label: "Dashboard", active: true },
  { label: "Peserta", active: false },
  { label: "Soal WPT", active: false },
  { label: "Soal PAPI", active: false },
  { label: "Hasil & Laporan", active: false },
  { label: "Pengaturan", active: false },
];

const stats = [
  { label: "TOTAL PESERTA", value: "128", note: "+6 minggu ini", noteColor: "text-neutral-400" },
  { label: "WPT SELESAI", value: "94", note: "73% dari total", noteColor: "text-neutral-400" },
  { label: "PAPI SELESAI", value: "81", note: "63% dari total", noteColor: "text-neutral-400" },
  { label: "MENUNGGU REVIEW", value: "17", note: "perlu ditinjau", noteColor: "text-orange-500" },
];

const participants = [
  {
    initials: "AL",
    name: "Ayu Lestari",
    code: "PSI-2031",
    wpt: "Selesai",
    papi: "Selesai",
    tanggal: "2 Agu 2026",
    profileSeed: 1,
  },
  {
    initials: "BS",
    name: "Bimo Saputra",
    code: "PSI-2032",
    wpt: "Selesai",
    papi: "Menunggu",
    tanggal: "2 Agu 2026",
    profileSeed: 2,
  },
  {
    initials: "CD",
    name: "Citra Dewi",
    code: "PSI-2033",
    wpt: "Menunggu",
    papi: "Selesai",
    tanggal: "1 Agu 2026",
    profileSeed: 3,
  },
  {
    initials: "DP",
    name: "Dimas Prakoso",
    code: "PSI-2034",
    wpt: "Selesai",
    papi: "Selesai",
    tanggal: "1 Agu 2026",
    profileSeed: 4,
  },
  {
    initials: "EW",
    name: "Eka Wulandari",
    code: "PSI-2035",
    wpt: "Belum mulai",
    papi: "Belum mulai",
    tanggal: "31 Jul 2026",
    profileSeed: 5,
  },
  {
    initials: "FN",
    name: "Farhan Nugraha",
    code: "PSI-2036",
    wpt: "Selesai",
    papi: "Selesai",
    tanggal: "31 Jul 2026",
    profileSeed: 6,
  },
];

function StatusBadge({ status }) {
  const styles = {
    Selesai: "bg-emerald-50 text-emerald-700",
    Menunggu: "bg-orange-50 text-orange-600",
    "Belum mulai": "bg-neutral-100 text-neutral-500",
  };
  const dotStyles = {
    Selesai: "bg-emerald-500",
    Menunggu: "bg-orange-500",
    "Belum mulai": "bg-neutral-400",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotStyles[status]}`} />
      {status}
    </span>
  );
}

function ProfileIcon({ seed }) {
  // Slightly varied organic blob outline per row, echoing the reference icon
  const rotations = [0, 40, 80, 120, 160, 200];
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ transform: `rotate(${rotations[seed % rotations.length]}deg)` }}
      className="text-teal-700/70"
    >
      <path
        d="M12 2C15 2 17 4 18 7C19 10 22 11 21 14C20 17 17 17 15 19C13 21 10 22 8 20C6 18 3 18 2 15C1 12 3 10 4 7C5 4 9 2 12 2Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export default function Dashboard() {
  const [filter, setFilter] = useState("Semua");

  return (
    <div className="flex min-h-screen w-full bg-neutral-100 font-sans text-neutral-800">
      {/* Sidebar */}
      <aside className="flex w-64 flex-col justify-between bg-teal-950 px-4 py-6 text-white">
        <div>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-left text-sm transition-colors ${
                  item.active
                    ? "bg-white text-teal-950 font-medium"
                    : "text-teal-100/80 hover:bg-white/5"
                }`}
              >
                <span className="text-[10px]">{item.active ? "◆" : "◇"}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div>
          <div className="mb-4 h-px w-full bg-teal-800" />
          <p className="text-xs text-teal-300/60">Klinika Admin v0.1 — Prototype</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 px-10 py-8">
        <div className="mb-6 flex justify-end">
          <button className="rounded-md bg-neutral-900 px-4 py-1.5 text-sm text-white shadow-sm">
            Ciutkan
          </button>
        </div>

        {/* Stat cards */}
        <div className="mb-6 grid grid-cols-4 gap-5">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-neutral-200 bg-white px-6 py-5 shadow-sm"
            >
              <p className="mb-3 text-[11px] font-medium tracking-wide text-neutral-400">
                {s.label}
              </p>
              <p className="font-serif text-4xl leading-none text-neutral-900">
                {s.value}
              </p>
              <p className={`mt-3 text-xs ${s.noteColor}`}>{s.note}</p>
            </div>
          ))}
        </div>

        {/* Table card */}
        <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
          <div className="flex items-center justify-between px-6 py-5">
            <h2 className="font-serif text-xl text-neutral-900">Peserta Terbaru</h2>
            <div className="flex gap-2">
              {["Semua", "Menunggu", "Selesai"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    filter === f
                      ? "bg-teal-950 text-white"
                      : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <table className="w-full border-collapse">
            <thead>
              <tr className="border-t border-neutral-100 text-left text-[11px] tracking-wide text-neutral-400">
                <th className="px-6 py-3 font-medium">PESERTA</th>
                <th className="px-6 py-3 font-medium">WPT</th>
                <th className="px-6 py-3 font-medium">PAPI</th>
                <th className="px-6 py-3 font-medium">PROFIL</th>
                <th className="px-6 py-3 font-medium text-right">TANGGAL</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((p) => (
                <tr key={p.code} className="border-t border-neutral-100">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-100 text-xs font-medium text-neutral-600">
                        {p.initials}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-neutral-900">{p.name}</p>
                        <p className="text-xs text-neutral-400">{p.code}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={p.wpt} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={p.papi} />
                  </td>
                  <td className="px-6 py-4">
                    <ProfileIcon seed={p.profileSeed} />
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-xs text-neutral-500">
                    {p.tanggal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
