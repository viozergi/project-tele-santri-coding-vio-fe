import React from 'react';
import { BookOpen, BookCheck, History, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { StatsCard } from '@/app/components/StatsCard';

export function StudentDashboard() {
    const navigate = useNavigate();

    const borrowedBooksCount = 2;
    const borrowHistory = 5;

    const myBorrowedBooks = [
        { id: '1', title: 'Laskar Pelangi', author: 'Andrea Hirata', dueDate: '2026-02-10' },
        { id: '2', title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', dueDate: '2026-02-12' },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Header */}
            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <h1 className="text-4xl text-slate-800">Dashboard Siswa</h1>
                        <Sparkles className="text-blue-500" size={28} />
                    </div>
                    <p className="text-slate-600 flex items-center gap-2">
                        <Calendar size={16} />
                        {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    title="Buku Dipinjam"
                    value={borrowedBooksCount}
                    icon={BookCheck}
                    color="text-orange-600"
                    bgColor="from-orange-500 to-orange-600"
                />
                <StatsCard
                    title="Buku Tersedia"
                    value={152}
                    icon={BookOpen}
                    color="text-blue-600"
                    bgColor="from-blue-500 to-blue-600"
                />
                <StatsCard
                    title="Riwayat Peminjaman"
                    value={borrowHistory}
                    icon={History}
                    color="text-purple-600"
                    bgColor="from-purple-500 to-purple-600"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Borrowed Books */}
                <Card gradient>
                    <h3 className="text-xl text-slate-800 mb-5 flex items-center gap-2">
                        <BookCheck className="text-blue-600" size={24} />
                        Buku yang Sedang Dipinjam
                    </h3>

                    {myBorrowedBooks.length > 0 ? (
                        <div className="space-y-3">
                            {myBorrowedBooks.map(book => (
                                <div key={book.id} className="p-5 bg-white hover:bg-blue-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-all duration-200 group hover:shadow-md">
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-sm">
                                            <BookOpen size={18} className="text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-medium text-slate-800 group-hover:text-blue-600 transition-colors">{book.title}</p>
                                            <p className="text-sm text-slate-500 mt-1">{book.author}</p>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                                        <span className="text-xs text-slate-500 flex items-center gap-1">
                                            <Calendar size={12} />
                                            Jatuh tempo: {new Date(book.dueDate).toLocaleDateString('id-ID')}
                                        </span>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => navigate('/siswa/pengembalian')}
                                            className="text-blue-600 hover:bg-blue-100"
                                        >
                                            Kembalikan
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-white rounded-xl border border-slate-100">
                            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                                <BookOpen size={32} className="text-slate-400" />
                            </div>
                            <p className="text-slate-500">Anda belum meminjam buku</p>
                        </div>
                    )}
                </Card>

                {/* Quick Menu */}
                <Card gradient>
                    <h3 className="text-xl text-slate-800 mb-5 flex items-center gap-2">
                        <Sparkles className="text-purple-600" size={24} />
                        Menu Cepat
                    </h3>

                    <div className="space-y-3">
                        <button
                            onClick={() => navigate('/siswa/peminjaman')}
                            className="w-full group"
                        >
                            <div className="p-5 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 rounded-xl transition-all duration-300 border border-blue-200 hover:shadow-lg hover:scale-[1.02]">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/30 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                            <BookOpen size={24} className="text-white" />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-medium text-slate-800 mb-1">Peminjaman Buku</p>
                                            <p className="text-xs text-slate-600">Lihat dan pinjam buku favorit</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={22} className="text-blue-600 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </button>

                        <button
                            onClick={() => navigate('/siswa/pengembalian')}
                            className="w-full group"
                        >
                            <div className="p-5 bg-gradient-to-r from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition-all duration-300 border border-green-200 hover:shadow-lg hover:scale-[1.02]">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg shadow-green-500/30 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                            <BookCheck size={24} className="text-white" />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-medium text-slate-800 mb-1">Pengembalian Buku</p>
                                            <p className="text-xs text-slate-600">Kembalikan buku pinjaman</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={22} className="text-green-600 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </button>
                    </div>
                </Card>
            </div>

            {/* History */}
            <Card gradient>
                <h3 className="text-xl text-slate-800 mb-5 flex items-center gap-2">
                    <History className="text-purple-600" size={24} />
                    Riwayat Peminjaman Terakhir
                </h3>

                <div className="space-y-2">
                    {[
                        { title: 'Matematika Dasar', date: '2026-01-25 - 2026-02-01', status: 'Dikembalikan' },
                        { title: 'Fisika untuk SMA', date: '2026-01-20 - 2026-01-27', status: 'Dikembalikan' },
                        { title: 'Kimia Organik', date: '2026-01-15 - 2026-01-22', status: 'Dikembalikan' },
                    ].map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-4 bg-white hover:bg-purple-50 rounded-xl border border-slate-100 hover:border-purple-200 transition-all duration-200 group">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-sm font-medium">
                                    {index + 1}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-800">{item.title}</p>
                                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                        <Calendar size={12} />
                                        {item.date}
                                    </p>
                                </div>
                            </div>
                            <span className="px-3 py-1.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg text-xs font-medium shadow-sm">
                                {item.status}
                            </span>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
