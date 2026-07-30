"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import AuthModal from "@/components/AuthModal";
import CreatePostModal from "@/components/CreatePostModal";

const links = [
  { href: "/", label: "首页" },
  { href: "/community", label: "社区" },
  { href: "/tools", label: "工具箱" },
  { href: "/news", label: "资讯" },
  { href: "/jobs", label: "求职" },
];

export default function Nav() {
  const pathname = usePathname();
  const { user, logout, refreshProfile } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [postOpen, setPostOpen] = useState(false);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const handlePostClick = () => {
    if (!user) {
      setAuthOpen(true);
    } else {
      setPostOpen(true);
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center justify-between px-8 bg-paper border-b-3 border-ink">
        <Link href="/" className="block">
          <span className="inline-block bg-yellow border-2 border-ink px-2.5 py-0.5 text-xl font-black tracking-tight -rotate-1">
            裁了吗
          </span>
        </Link>

        <div className="flex gap-1">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 text-sm font-bold border-2 transition-all ${
                  isActive
                    ? "border-ink bg-yellow shadow-hard-sm"
                    : "border-transparent hover:bg-light"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="px-3 py-1.5 text-sm font-bold border-2 border-ink bg-green/20">
                {user.nickname}
              </span>
              <button
                onClick={logout}
                className="px-4 py-1.5 text-sm font-bold border-2 border-ink btn-press hover:bg-pink/20"
              >
                退出
              </button>
            </>
          ) : (
            <button
              onClick={() => setAuthOpen(true)}
              className="px-4 py-1.5 text-sm font-bold border-2 border-ink btn-press hover:bg-yellow"
            >
              登录
            </button>
          )}
          <button
            onClick={handlePostClick}
            className="px-4 py-1.5 text-sm font-bold border-2 border-ink bg-ink text-paper btn-press shadow-hard-sm hover:bg-blue"
          >
            发帖
          </button>
        </div>
      </nav>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <CreatePostModal open={postOpen} onClose={() => setPostOpen(false)} />
    </>
  );
}
