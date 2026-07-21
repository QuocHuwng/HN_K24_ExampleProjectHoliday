import React from "react";

function CommentsTab({
    comments = [],
    loadingComments,
    handleDeleteComment
}) {

    if (loadingComments) {
        return (
            <div className="text-center py-10 text-gray-400">
                Đang tải danh sách bình luận...
            </div>
        );
    }

    return (
        <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">

            <div className="flex justify-between items-center p-6 border-b border-gray-800">
                <h2 className="text-2xl font-bold text-white">
                    💬 Quản Lý Bình Luận
                </h2>

                <span className="px-4 py-2 bg-gray-800 rounded-lg text-gray-300">
                    Tổng: {comments.length}
                </span>
            </div>

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead className="bg-gray-800">

                        <tr className="text-left">

                            <th className="px-4 py-3">
                                ID
                            </th>

                            <th className="px-4 py-3">
                                Người bình luận
                            </th>

                            <th className="px-4 py-3">
                                Truyện
                            </th>

                            <th className="px-4 py-3">
                                Nội dung
                            </th>

                            <th className="px-4 py-3">
                                Thời gian
                            </th>

                            <th className="px-4 py-3 text-center">
                                Thao tác
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {comments.length === 0 && (

                            <tr>

                                <td
                                    colSpan="6"
                                    className="text-center py-10 text-gray-500"
                                >
                                    Chưa có bình luận nào.
                                </td>

                            </tr>

                        )}

                        {comments.map((comment) => (

                            <tr
                                key={comment.id}
                                className="border-b border-gray-800 hover:bg-gray-800/40 transition"
                            >

                                <td className="px-4 py-4">
                                    {comment.id}
                                </td>

                                <td className="px-4 py-4">

                                    <div className="flex items-center gap-3">

                                        <img
                                            src={
                                                comment.user?.avatar ||
                                                "https://i.pravatar.cc/150?img=12"
                                            }
                                            alt=""
                                            className="w-10 h-10 rounded-full object-cover"
                                        />

                                        <div>

                                            <p className="font-semibold text-white">
                                                {comment.user?.fullName}
                                            </p>

                                            <p className="text-sm text-gray-400">
                                                @{comment.user?.username}
                                            </p>

                                        </div>

                                    </div>

                                </td>

                                <td className="px-4 py-4">

                                    <div className="max-w-xs">

                                        <p className="font-medium text-amber-400 line-clamp-2">
                                            {comment.story?.title}
                                        </p>

                                    </div>

                                </td>

                                <td className="px-4 py-4">

                                    <div className="max-w-md break-words whitespace-pre-wrap">

                                        {comment.content}

                                    </div>

                                </td>

                                <td className="px-4 py-4 text-sm text-gray-400">

                                    {new Date(comment.createdAt).toLocaleString("vi-VN")}

                                </td>

                                <td className="px-4 py-4 text-center">

                                    <button
                                        onClick={() =>
                                            handleDeleteComment(comment.id)
                                        }
                                        className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
                                    >
                                        🗑 Xóa
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default CommentsTab;