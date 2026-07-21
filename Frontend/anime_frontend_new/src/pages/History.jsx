import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { historyService } from "../services/historyService";

function History() {

    const navigate = useNavigate();

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const res = await historyService.getHistory();
            setHistory(res.data);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-zinc-950 flex justify-center items-center text-amber-400 text-lg">
                Đang tải lịch sử đọc...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white">

            {/* HEADER */}

            <div className="sticky top-0 z-50 backdrop-blur bg-zinc-950/80 border-b border-zinc-800">

                <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">

                    <button
                        onClick={() => navigate(-1)}
                        className="text-zinc-400 hover:text-amber-400 transition"
                    >
                        ← Quay lại
                    </button>

                    <h1 className="text-2xl font-bold tracking-wide">
                        📖 Lịch sử đọc
                    </h1>

                    <div></div>

                </div>

            </div>

            <div className="max-w-6xl mx-auto px-6 py-10">

                {history.length === 0 ? (

                    <div className="text-center py-32">

                        <div className="text-7xl mb-6">
                            📚
                        </div>

                        <h2 className="text-3xl font-semibold mb-3">
                            Chưa có lịch sử đọc
                        </h2>

                        <p className="text-zinc-500">
                            Hãy bắt đầu đọc một bộ truyện bạn yêu thích.
                        </p>

                    </div>

                ) : (

                    <div className="grid lg:grid-cols-2 gap-6">

                        {history.map(item => (

                            <Link
                                key={item.id}
                                to={`/story/${item.storyId}/chapter/${item.chapterId}`}
                                className="group"
                            >

                                <div className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-3xl overflow-hidden hover:border-amber-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 transition duration-300">

                                    <div className="flex">

                                        <img
                                            src={item.coverImage}
                                            alt=""
                                            className="w-36 h-52 object-cover group-hover:scale-105 transition duration-300"
                                        />

                                        <div className="flex-1 p-6 flex flex-col justify-between">

                                            <div>

                                                <span className="inline-block px-3 py-1 text-xs rounded-full bg-amber-500 text-black font-bold">
                                                    Đã đọc
                                                </span>

                                                <h2 className="mt-4 text-xl font-bold leading-7 group-hover:text-amber-400 transition">
                                                    {item.storyTitle}
                                                </h2>

                                                <p className="mt-3 text-zinc-400">
                                                    {item.chapterTitle}
                                                </p>

                                            </div>

                                            <div>

                                                <div className="text-sm text-zinc-500">
                                                    Chương {item.chapterNumber}
                                                </div>

                                                <div className="mt-2 text-xs text-zinc-600">
                                                    Đọc lần cuối
                                                </div>

                                                <div className="text-sm text-amber-400">

                                                    {new Date(item.readAt).toLocaleString("vi-VN")}

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </Link>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default History;