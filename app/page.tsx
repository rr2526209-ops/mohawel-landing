"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async () => {
    if (!email.includes("@")) return;

    setLoading(true);

    await fetch("/api/subscribe", {
      method: "POST",
      body: JSON.stringify({ email }),
    });

    setLoading(false);
    setDone(true);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center space-y-8">

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          حوّل فيديو واحد إلى محتوى أسبوع كامل
        </h1>

        <p className="text-gray-300 text-lg">
          مقال + تغريدات + ملخصات + منشورات خلال دقائق بدل ساعات من العمل اليدوي.
        </p>

        <div className="bg-[#111827] p-6 rounded-2xl space-y-4">
          <p className="text-gray-300">
            اكتب إيميلك للحصول على الوصول المبكر
          </p>

          <input
            className="w-full p-3 rounded-xl bg-black border border-gray-700 outline-none"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            onClick={submit}
            className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-xl font-bold"
          >
            {loading ? "جارٍ الحفظ..." : "انضم الآن"}
          </button>

          {done && (
            <p className="text-green-400 text-sm">
              تم تسجيلك بنجاح
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
          <div>مقال جاهز للنشر</div>
          <div>خيط تويتر</div>
          <div>ملخص احترافي</div>
        </div>

      </div>
    </div>
  );
}