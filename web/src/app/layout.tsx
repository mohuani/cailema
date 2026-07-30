import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import { AuthProvider } from "@/lib/auth-context";

export const metadata: Metadata = {
  title: "裁了吗 - 被裁不丢人，重新出发很酷",
  description: "面向被裁员工的综合服务平台：社区交流、赔偿计算、法律资讯、求职服务",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <AuthProvider>
          <Nav />
          <main className="flex-1 pt-[60px]">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
