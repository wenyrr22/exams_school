"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function TrialLesson() {
  const [form, setForm] = useState({ name: "", phone: "", subject: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", phone: "", subject: "" });
  };

  return (
    <section id="trial" className="py-[80px] md:py-[140px] bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-primary to-orange-600 rounded-[28px] p-8 md:p-14 overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 right-10 w-40 h-40 border-2 border-white rounded-full" />
            <div className="absolute bottom-10 left-10 w-24 h-24 border-2 border-white rounded-full" />
            <div className="absolute top-1/2 left-1/2 w-64 h-64 border border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          </div>

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 bg-white/20 text-white text-[13px] font-semibold rounded-full mb-5">
                Пробный урок
              </div>
              <h2 className="text-[32px] md:text-[44px] font-extrabold text-white leading-[1.15] tracking-tight">
                Первый урок бесплатно
              </h2>
              <p className="mt-5 text-white/80 text-[18px] max-w-md leading-relaxed">
                Познакомьтесь с преподавателем и форматом обучения
              </p>
              <ul className="mt-6 space-y-3">
                {["Бесплатная диагностика", "Индивидуальный план", "Онлайн и оффлайн"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-white/90 text-[15px]">
                    <svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-[24px] p-7 shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-[14px] font-medium text-gray-700 mb-1.5">
                      Имя
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-[15px]"
                      placeholder="Ваше имя"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-gray-700 mb-1.5">
                      Телефон
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-[15px]"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-gray-700 mb-1.5">
                      Предмет
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-[15px] bg-white"
                    >
                      <option value="">Выберите предмет</option>
                      <option>Математика</option>
                      <option>Русский язык</option>
                      <option>Физика</option>
                      <option>Химия</option>
                      <option>Информатика</option>
                      <option>Обществознание</option>
                      <option>Английский язык</option>
                      <option>Биология</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-5 w-full py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-orange-600 transition-all shadow-[0_4px_16px_rgba(255,107,44,0.3)] hover:shadow-[0_6px_24px_rgba(255,107,44,0.4)] text-[15px]"
                >
                  Записаться
                </button>
                <p className="mt-3 text-[12px] text-gray-400 text-center">
                  Нажимая кнопку, вы соглашаетесь с политикой обработки данных
                </p>
              </form>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-accent-green/10 border border-accent-green/20 rounded-xl text-center"
                >
                  <p className="text-accent-green font-semibold text-[14px]">
                    Заявка отправлена! Мы свяжемся с вами в ближайшее время.
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
