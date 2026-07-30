"use client";

import { useState, useEffect, useCallback } from "react";
import { api, getToken } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import CreatePostModal from "@/components/CreatePostModal";
import AuthModal from "@/components/AuthModal";

interface Post {
  id: number;
  title: string;
  content: string;
  category: string;
  authorName: string;
  isAnonymous: number;
  viewCount: number;
  commentCount: number;
  reactions: Record<string, number>;
  createdAt: string;
}

const categoryMap: Record<string, { label: string; color: string }> = {
  story: { label: "经历", color: "bg-pink text-white" },
  rights: { label: "维权", color: "bg-blue text-white" },
  emotion: { label: "树洞", color: "bg-green" },
  offer: { label: "Offer", color: "bg-yellow" },
  gossip: { label: "八卦", color: "bg-orange text-white" },
  question: { label: "问答", color: "bg-light" },
};

const filterTabs = [
  { value: "", label: "全部" },
  { value: "story", label: "裁员经历" },
  { value: "rights", label: "维权互助" },
  { value: "emotion", label: "情绪树洞" },
  { value: "offer", label: "晒Offer" },
  { value: "gossip", label: "行业八卦" },
  { value: "question", label: "求助问答" },
];

const reactionTypes = [
  { key: "hug", label: "抱抱" },
  { key: "cheer", label: "加油" },
  { key: "same", label: "同感" },
  { key: "congrats", label: "恭喜" },
  { key: "save", label: "收藏" },
  { key: "respect", label: "瑞思拜" },
];

export default function CommunityPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [hotPosts, setHotPosts] = useState<Post[]>([]);
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [reactedIds, setReactedIds] = useState<Set<string>>(new Set());

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), pageSize: "10" });
      if (category) params.set("category", category);
      const data = await api(`/post/list?${params}`);
      setPosts(data.list || []);
      setTotal(data.total || 0);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [page, category]);

  const fetchHot = useCallback(async () => {
    try {
      const data = await api("/post/hot");
      setHotPosts(data?.list || []);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    fetchHot();
  }, [fetchHot]);

  const handleReact = async (postId: number, reactionType: string) => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    const key = `${postId}_${reactionType}`;
    try {
      await api("/post/react", {
        method: "POST",
        headers: { Authorization: getToken() || "" },
        body: JSON.stringify({ postId, type: reactionType }),
      });
      setReactedIds((prev) => {
        const next = new Set(prev);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        return next;
      });
      fetchPosts();
    } catch {
      // ignore
    }
  };

  const handlePostClick = () => {
    if (!user) {
      setAuthModalOpen(true);
    } else {
      setPostModalOpen(true);
    }
  };

  const formatTime = (t: string) => {
    if (!t) return "";
    const d = new Date(t);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    if (diff < 3600000) return `${Math.max(1, Math.floor(diff / 60000))}分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
    return `${Math.floor(diff / 86400000)}天前`;
  };

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="max-w-[1200px] mx-auto px-8">
      <div className="pt-12 flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-[-2px]">社区</h1>
          <p className="text-gray mt-1.5 text-sm">说真话的地方。匿名可选，录音必备。</p>
        </div>
        <button
          onClick={handlePostClick}
          className="px-5 py-2.5 text-sm font-bold border-2 border-ink bg-ink text-paper btn-press shadow-hard-sm hover:bg-blue"
        >
          发帖
        </button>
      </div>

      <div className="grid grid-cols-[1fr_280px] gap-7 py-12">
        {/* Feed */}
        <div className="flex flex-col gap-5">
          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => { setCategory(tab.value); setPage(1); }}
                className={`px-3.5 py-1.5 text-xs font-bold border-2 transition-all ${
                  category === tab.value
                    ? "border-ink bg-yellow shadow-hard-sm"
                    : "border-ink/20 hover:border-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {loading && (
            <div className="py-12 text-center text-sm font-bold text-gray">加载中...</div>
          )}

          {!loading && posts.length === 0 && (
            <div className="py-16 text-center border-hard">
              <p className="text-lg font-black mb-2">还没有帖子</p>
              <p className="text-sm text-gray">来发第一帖吧</p>
            </div>
          )}

          {posts.map((post) => {
            const cat = categoryMap[post.category] || { label: post.category, color: "bg-light" };
            return (
              <div key={post.id} className="border-hard p-6 bg-paper shadow-hard-sm">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 border-2 border-ink flex items-center justify-center text-xs font-black bg-light">
                    {post.isAnonymous ? "匿" : (post.authorName || "用")[0]}
                  </div>
                  <div>
                    <div className="text-[13px] font-bold">{post.authorName}</div>
                    <div className="text-[11px] text-gray">{formatTime(post.createdAt)}</div>
                  </div>
                  {post.isAnonymous === 1 && (
                    <span className="text-[10px] px-1.5 py-px border-[1.5px] border-pink text-pink font-bold">匿名</span>
                  )}
                  <span className={`ml-auto text-[11px] font-bold px-2 py-0.5 border-2 border-ink ${cat.color}`}>
                    {cat.label}
                  </span>
                </div>
                <h3 className="text-[17px] font-black mb-2">{post.title}</h3>
                <p className="text-sm text-[#444] leading-relaxed line-clamp-3">{post.content}</p>

                <div className="flex gap-1.5 mt-3">
                  {reactionTypes.map((rt) => {
                    const count = post.reactions?.[rt.key] || 0;
                    const reacted = reactedIds.has(`${post.id}_${rt.key}`);
                    return (
                      <button
                        key={rt.key}
                        onClick={() => handleReact(post.id, rt.key)}
                        className={`text-[11px] px-2 py-0.5 border-[1.5px] border-ink font-bold transition-all btn-press ${
                          reacted ? "bg-yellow shadow-hard-sm" : "hover:bg-light"
                        }`}
                      >
                        {rt.label} {count > 0 && count}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-4 mt-3.5 pt-3 border-t-2 border-dashed border-[#eee] text-xs text-gray font-bold">
                  <span>{post.commentCount || 0} 评论</span>
                  <span>{post.viewCount || 0} 浏览</span>
                </div>
              </div>
            );
          })}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-4">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 text-sm font-bold border-2 border-ink transition-all ${
                    page === p ? "bg-yellow shadow-hard-sm" : "hover:bg-light"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Panel */}
        <div className="sticky top-[100px] h-fit flex flex-col gap-4">
          <div className="border-hard p-4.5 shadow-hard-sm">
            <h4 className="text-sm font-black mb-2.5 pb-2 border-b-2 border-ink">热门帖子</h4>
            <ul>
              {hotPosts.length === 0 && (
                <li className="text-[13px] py-2 text-gray">暂无数据</li>
              )}
              {hotPosts.slice(0, 5).map((item, i) => (
                <li key={item.id} className="text-[13px] py-1.5 border-b border-dashed border-[#ddd] cursor-pointer hover:text-blue font-medium">
                  <span className="font-mono font-bold text-pink mr-2">{i + 1}</span>
                  {item.title}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-hard p-4.5 shadow-hard-sm bg-yellow">
            <h4 className="text-sm font-black mb-2.5 pb-2 border-b-2 border-ink">本周话题</h4>
            <p className="text-[13px] font-bold">&quot;被裁后你做的第一件爽事?&quot;</p>
            <button
              onClick={handlePostClick}
              className="mt-3 w-full px-4 py-2 text-sm font-bold border-2 border-ink bg-ink text-paper btn-press shadow-hard-sm"
            >
              参与
            </button>
          </div>
        </div>
      </div>

      <CreatePostModal
        open={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        onSuccess={fetchPosts}
      />
      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}
