"use client";

import { useState, FormEvent } from "react";
import { useAuth } from "@/lib/auth-context";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AuthModal({ open, onClose }: Props) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState("");
  const { login, register, loading } = useAuth();

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      if (mode === "login") {
        await login(username, password);
      } else {
        await register(username, password, nickname || username);
      }
      setUsername("");
      setPassword("");
      setNickname("");
      onClose();
    } catch (err: any) {
      setError(err.message || "操作失败");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-ink/60" onClick={onClose} />
      <div className="relative w-[400px] bg-paper border-3 border-ink shadow-hard p-8">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center border-2 border-ink font-black text-lg hover:bg-pink transition-colors"
        >
          X
        </button>

        <h2 className="text-2xl font-black mb-6">
          {mode === "login" ? "登录" : "注册"}
        </h2>

        <div className="flex mb-6 border-2 border-ink">
          <button
            className={`flex-1 py-2 text-sm font-bold transition-colors ${
              mode === "login" ? "bg-yellow" : "bg-paper hover:bg-light"
            }`}
            onClick={() => { setMode("login"); setError(""); }}
          >
            登录
          </button>
          <button
            className={`flex-1 py-2 text-sm font-bold border-l-2 border-ink transition-colors ${
              mode === "register" ? "bg-yellow" : "bg-paper hover:bg-light"
            }`}
            onClick={() => { setMode("register"); setError(""); }}
          >
            注册
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === "register" && (
            <div>
              <label className="block text-xs font-bold mb-1 uppercase tracking-wide">
                昵称
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="给自己起个名"
                className="w-full px-3 py-2.5 border-2 border-ink bg-white text-sm font-medium placeholder:text-ink/30 focus:outline-none focus:shadow-hard-sm transition-shadow"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold mb-1 uppercase tracking-wide">
              用户名
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="输入用户名"
              required
              className="w-full px-3 py-2.5 border-2 border-ink bg-white text-sm font-medium placeholder:text-ink/30 focus:outline-none focus:shadow-hard-sm transition-shadow"
            />
          </div>

          <div>
            <label className="block text-xs font-bold mb-1 uppercase tracking-wide">
              密码
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="输入密码"
              required
              className="w-full px-3 py-2.5 border-2 border-ink bg-white text-sm font-medium placeholder:text-ink/30 focus:outline-none focus:shadow-hard-sm transition-shadow"
            />
          </div>

          {error && (
            <div className="px-3 py-2 border-2 border-pink bg-pink/10 text-sm font-bold text-pink">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full py-3 border-2 border-ink bg-ink text-paper font-black text-sm btn-press shadow-hard-sm hover:bg-blue disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "处理中..." : mode === "login" ? "登录" : "注册并登录"}
          </button>
        </form>

        <p className="mt-4 text-xs text-ink/50 font-medium text-center">
          被裁不丢人，重新出发很酷
        </p>
      </div>
    </div>
  );
}
