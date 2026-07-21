import React, { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../services/api";

function Profile() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    // Lấy thông tin từ localStorage
    const username = localStorage.getItem("username");
    const email = localStorage.getItem("email");
    const role = localStorage.getItem("role");

    const [fullname, setFullname] = useState(
        localStorage.getItem("fullname") || ""
    );

    const [avatar, setAvatar] = useState(
        localStorage.getItem("avatar")
    );

    // State đổi mật khẩu
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPasswordForm, setShowPasswordForm] = useState(false);

    const logout = () => {
        localStorage.clear();

        toast.success("Đăng xuất thành công!");

        setTimeout(() => {
            navigate("/");
        }, 800);
    };

    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await API.post("/user/avatar", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });

            setAvatar(res.data.avatar);
            localStorage.setItem("avatar", res.data.avatar);
            window.dispatchEvent(new Event("avatarChanged"));

            toast.success("Đổi avatar thành công!");
        } catch (error) {
            console.error(error);
            toast.error("Đổi avatar thất bại!");
        }
    };

    const handleUpdateFullName = async () => {
        if (!fullname.trim()) {
            toast.error("Họ tên không được để trống!");
            return;
        }

        try {
            const res = await API.put(
                "/user/profile/full-name",
                {
                    fullName: fullname
                }
            );

            localStorage.setItem(
                "fullname",
                res.data.fullName
            );

            toast.success(res.data.message);

        } catch (error) {
            console.error(error);
            toast.error("Cập nhật họ tên thất bại!");
        }
    };

    const handleChangePassword = async () => {
        if (!oldPassword || !newPassword || !confirmPassword) {
            toast.error("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        try {
            const res = await API.put(
                "/user/profile/change-password",
                {
                    oldPassword,
                    newPassword,
                    confirmPassword
                }
            );

            toast.success(res.data.message);

            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setShowPasswordForm(false);

        } catch (error) {
            console.error(error);
            toast.error(
                error.response?.data?.message ||
                "Đổi mật khẩu thất bại!"
            );
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 flex justify-center items-center p-6">

            <div className="w-full max-w-lg bg-gray-900 rounded-2xl border border-gray-800 p-8 relative">

                {/* Nút Quay lại */}
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-6 left-6 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-xl transition"
                >
                    ← Quay lại
                </button>

                <div className="flex flex-col items-center">

                    <img
                        src={avatar || "https://i.pravatar.cc/150?img=12"}
                        alt="Avatar"
                        className="w-28 h-28 rounded-full border-4 border-amber-500 cursor-pointer"
                        onClick={() => fileInputRef.current.click()}
                    />

                    <input
                        type="file"
                        hidden
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={handleUpload}
                    />

                    {/* Hiển thị Họ và tên làm tiêu đề chính */}
                    <h1 className="text-3xl font-bold text-white mt-5">
                        {fullname}
                    </h1>

                    <p className="text-gray-400 mt-1 text-sm">
                        @{username}
                    </p>

                    <p className="text-gray-400 mt-1">
                        {email}
                    </p>

                    <span className="mt-3 px-4 py-1 rounded-full bg-amber-500 text-black font-bold text-xs uppercase tracking-wider">
                        {role}
                    </span>

                </div>

                <div className="mt-8 space-y-4">

                    {/* Card Họ và tên */}
                    <div className="bg-gray-800/80 rounded-xl p-4 border border-gray-700/50">
                        <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Họ và tên</p>

                        <input
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                            className="w-full mt-2 bg-gray-700 text-white rounded-lg px-3 py-2 outline-none"
                        />

                        <button
                            onClick={handleUpdateFullName}
                            className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-xl transition"
                        >
                            💾 Lưu thay đổi
                        </button>
                    </div>

                    <div className="bg-gray-800/80 rounded-xl p-4 border border-gray-700/50">
                        <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Tên tài khoản</p>
                        <p className="text-white font-medium mt-1">{username}</p>
                    </div>

                    <div className="bg-gray-800/80 rounded-xl p-4 border border-gray-700/50">
                        <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Email</p>
                        <p className="text-white font-medium mt-1">{email}</p>
                    </div>

                    <div className="bg-gray-800/80 rounded-xl p-4 border border-gray-700/50">
                        <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Vai trò</p>
                        <p className="text-white font-medium mt-1">{role}</p>
                    </div>

                    {/* Đổi mật khẩu */}
                    <div className="bg-gray-800/80 rounded-xl p-4 border border-gray-700/50">
                        <button
                            onClick={() => setShowPasswordForm(!showPasswordForm)}
                            className="w-full text-left text-amber-400 font-bold"
                        >
                            🔐 Đổi mật khẩu
                        </button>

                        {showPasswordForm && (
                            <div className="mt-4 space-y-3">
                                <input
                                    type="password"
                                    placeholder="Mật khẩu hiện tại"
                                    value={oldPassword}
                                    onChange={(e) => setOldPassword(e.target.value)}
                                    className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 outline-none"
                                />

                                <input
                                    type="password"
                                    placeholder="Mật khẩu mới"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 outline-none"
                                />

                                <input
                                    type="password"
                                    placeholder="Nhập lại mật khẩu mới"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 outline-none"
                                />

                                <button
                                    onClick={handleChangePassword}
                                    className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-xl"
                                >
                                    🔒 Cập nhật mật khẩu
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Nút Lịch sử đọc */}
                    <Link
                        to="/history"
                        className="block w-full bg-gray-800 hover:bg-gray-700 text-center py-3 rounded-xl text-white font-medium transition mt-2 border border-gray-700"
                    >
                        📖 Xem Lịch Sử Đọc
                    </Link>

                </div>

                <button
                    onClick={logout}
                    className="w-full mt-8 bg-red-500 hover:bg-red-600 py-3 rounded-xl text-white font-bold transition"
                >
                    Đăng xuất
                </button>

            </div>

        </div>
    );
}

export default Profile;