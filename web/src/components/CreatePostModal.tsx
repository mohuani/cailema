"use client";

import { useState, FormEvent } from "react";
import { api, getToken } from "@/lib/api";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const categories = [
  { value: "story", label: "裁员经历" },
  { value: "rights", label: "维权互助" },
  { value: "emotion", label: "情绪树洞" },
  { value: "offer", label: "晒Offer" },
  { value: "gossip", label: "行业八卦" },
  { value: "question", label: "求助问答" },
];

export default function CreatePostModal({ open, onClose, onSuccess }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("story");
  const [anonymous, setAnonymous] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("标题不能为空");
      return;
    }
    if (!content.trim()) {
      setError("内容不能为空");
      return;
    }

    setSubmitting(true);
    try {
      await api("/post/create", {
        method: "POST",
        headers: { Authorization: getToken() || "" },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
          category,
          isAnonymous: anonymous ? 1 : 0,
        }),
      });
      setTitle("");
      setContent("");
      setCategory("story");
      setAnonymous(false);
      onClose();
      onSuccess?.();
    } catch (err: any) {
      setError(err.message || "发帖失败");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-ink/60" onClick={onClose} />
      <div className="relative w-[560px] max-h-[85vh] overflow-y-auto bg-paper border-3 border-ink shadow-hard p-8">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center border-2 border-ink font-black text-lg hover:bg-pink transition-colors"
        >
          X
        </button>

        <h2 className="text-2xl font-black mb-6">发帖</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-xs font-bold mb-1 uppercase tracking-wide">
              分类
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setCategory(c.value)}
                  className={`px-3 py-1.5 text-xs font-bold border-2 border-ink transition-all ${
                    category === c.value
                      ? "bg-yellow shadow-hard-sm"
                      : "bg-white hover:bg-light"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1 uppercase tracking-wide">
              标题
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="一句话说清楚你的事"
              maxLength={100}
              className="w-full px-3 py-2.5 border-2 border-ink bg-white text-sm font-medium placeholder:text-ink/30 focus:outline-none focus:shadow-hard-sm transition-shadow"
            />
          </div>

          <div>
            <label className="block text-xs font-bold mb-1 uppercase tracking-wide">
              内容
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="详细说说你的经历、问题或者想法..."
              rows={8}
              className="w-full px-3 py-2.5 border-2 border-ink bg-white text-sm font-medium placeholder:text-ink/30 focus:outline-none focus:shadow-hard-sm transition-shadow resize-y"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAnonymous(!anonymous)}
              className={`relative w-12 h-6 border-2 border-ink transition-colors ${
                anonymous ? "bg-green" : "bg-white"
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 bg-ink transition-all ${
                  anonymous ? "left-6" : "left-0.5"
                }`}
              />
            </button>
            <span className="text-sm font-bold">匿名发布</span>
            <span className="text-xs text-ink/40 font-medium">
              匿名后显示为"匿名用户"
            </span>
          </div>

          {error && (
            <div className="px-3 py-2 border-2 border-pink bg-pink/10 text-sm font-bold text-pink">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 border-2 border-ink bg-ink text-paper font-black text-sm btn-press shadow-hard-sm hover:bg-blue disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "发布中..." : "发布"}
          </button>
        </form>
      </div>
    </div>
  );
}
