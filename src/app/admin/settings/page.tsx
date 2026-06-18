"use client";

import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        setSettings(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function handleSave() {
    setSaving(true);
    await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  if (loading) return <AdminLayoutClient><p className="text-center py-8">加载中...</p></AdminLayoutClient>;

  const fields = [
    { key: "name", label: "名字", type: "text" },
    { key: "displayName", label: "显示名", type: "text" },
    { key: "tagline", label: "一句话介绍", type: "text" },
    { key: "motto", label: "座右铭", type: "text" },
    { key: "avatar", label: "头像路径", type: "text" },
    { key: "location", label: "所在地", type: "text" },
    { key: "school", label: "学校", type: "text" },
    { key: "age", label: "年龄", type: "text" },
    { key: "gender", label: "性别", type: "text" },
    { key: "occupation", label: "职业方向", type: "text" },
    { key: "description", label: "个人简介", type: "textarea" },
    { key: "github", label: "GitHub 链接", type: "url" },
    { key: "email", label: "邮箱", type: "email" },
    { key: "wechatQR", label: "微信二维码路径", type: "text" },
    { key: "qqQR", label: "QQ二维码路径", type: "text" },
    { key: "footer_copyright", label: "版权名称", type: "text" },
    { key: "footer_icp", label: "ICP 备案号", type: "text" },
    { key: "footer_icpLink", label: "ICP 链接", type: "url" },
  ];

  return (
    <AdminLayoutClient>
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold mb-6">基本信息</h1>

        <div className="space-y-4 mb-8">
          {fields.map(({ key, label, type }) => (
            <div key={key}>
              <label className="block text-sm font-medium mb-1">{label}</label>
              {type === "textarea" ? (
                <textarea
                  value={settings[key] || ""}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50 transition min-h-[80px]"
                />
              ) : (
                <input
                  type={type}
                  value={settings[key] || ""}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50 transition"
                />
              )}
            </div>
          ))}
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className={`px-6 py-2 rounded-lg text-white transition ${
            saved
              ? "bg-green-500"
              : "bg-peach hover:bg-coral"
          } disabled:opacity-50`}
        >
          {saving ? "保存中..." : saved ? "已保存 ✓" : "保存修改"}
        </button>
      </div>
    </AdminLayoutClient>
  );
}
