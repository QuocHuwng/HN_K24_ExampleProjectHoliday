import React from "react";

function UsersTab({
    users,
    loadingUsers,
    handleToggleUser
}) {

    if (loadingUsers) {
        return (
            <div className="flex justify-center items-center h-60">
                <p className="text-gray-400 text-lg">
                    Đang tải danh sách người dùng...
                </p>
            </div>
        );
    }

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">

            <div className="overflow-x-auto">

                <table className="min-w-full text-sm">

                    <thead className="bg-gray-800 text-gray-300 uppercase">

                        <tr>

                            <th className="px-4 py-3 text-center">
                                Avatar
                            </th>

                            <th className="px-4 py-3 text-left">
                                Username
                            </th>

                            <th className="px-4 py-3 text-left">
                                Họ tên
                            </th>

                            <th className="px-4 py-3 text-left">
                                Email
                            </th>

                            <th className="px-4 py-3 text-center">
                                Vai trò
                            </th>

                            <th className="px-4 py-3 text-center">
                                Trạng thái
                            </th>

                            <th className="px-4 py-3 text-center">
                                Thao tác
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {users.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="7"
                                    className="text-center py-10 text-gray-500"
                                >
                                    Không có người dùng nào.
                                </td>

                            </tr>

                        ) : (

                            users.map((user) => (

                                <tr
                                    key={user.id}
                                    className="border-b border-gray-800 hover:bg-gray-800 transition"
                                >

                                    <td className="px-4 py-3 text-center">

                                        <img
                                            src={
                                                user.avatar ||
                                                "https://i.pravatar.cc/100?img=12"
                                            }
                                            alt=""
                                            className="w-11 h-11 rounded-full object-cover mx-auto border border-gray-700"
                                        />

                                    </td>

                                    <td className="px-4 py-3 font-semibold text-white">
                                        {user.username}
                                    </td>

                                    <td className="px-4 py-3 text-gray-300">
                                        {user.fullName}
                                    </td>

                                    <td className="px-4 py-3 text-gray-300">
                                        {user.email}
                                    </td>

                                    <td className="px-4 py-3 text-center">

                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-bold
                                            ${user.role === "ADMIN"
                                                    ? "bg-purple-600 text-white"
                                                    : "bg-blue-600 text-white"
                                                }`}
                                        >
                                            {user.role}
                                        </span>

                                    </td>

                                    <td className="px-4 py-3 text-center">

                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-bold
                                            ${user.status === "ACTIVE"
                                                    ? "bg-green-600 text-white"
                                                    : "bg-red-600 text-white"
                                                }`}
                                        >
                                            {user.status}
                                        </span>

                                    </td>

                                    <td className="px-4 py-3 text-center">

                                        {user.role === "ADMIN" ? (

                                            <span className="text-gray-500">
                                                —
                                            </span>

                                        ) : (

                                            <button

                                                onClick={() =>
                                                    handleToggleUser(user)
                                                }

                                                className={`px-4 py-2 rounded-lg text-sm font-bold transition
                                                ${user.status === "ACTIVE"
                                                        ? "bg-red-600 hover:bg-red-700 text-white"
                                                        : "bg-green-600 hover:bg-green-700 text-white"
                                                    }`}

                                            >

                                                {user.status === "ACTIVE"
                                                    ? "🔒 Khóa"
                                                    : "🔓 Mở khóa"}

                                            </button>

                                        )}

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default UsersTab;