import React from 'react';

const Peserta = () => {
    return (
        <>

        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
            <div>
            <h1 className="font-serif text-4xl text-neutral-900">Manajemen Peserta</h1>
            <p className="mt-2 text-sm text-neutral-500">
                Kelola daftar peserta, kode akses, dan status pengerjaan test
            </p>
            </div>
            <button className="flex items-center gap-2 rounded-lg bg-teal-950 px-5 py-3 text-sm font-medium text-white shadow-sm">
            + Undang Peserta
            </button>
        </div>

        {/* Searching */}

        </>

    );
}

export default Peserta;
