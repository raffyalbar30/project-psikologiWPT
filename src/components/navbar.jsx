import React from 'react';

const Navbar = () => {
     
const navItems = [
  { label: "Dashboard", active: true },
  { label: "Peserta", active: false },
  { label: "Soal WPT", active: false },
  { label: "Soal PAPI", active: false },
  { label: "Hasil & Laporan", active: false },
  { label: "Pengaturan", active: false },
];
 

    return (
         <>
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
         </>
    );
}

export default Navbar;
