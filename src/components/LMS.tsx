"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    text: "Расписание и задания",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    text: "Материалы к ДЗ",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    text: "Пробные тесты",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    text: "Аналитика прогресса",
  },
];

export default function LMS() {
  return (
    <section className="py-[80px] md:py-[140px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[13px] font-semibold rounded-full mb-5">
              Личный кабинет
            </div>
            <h2 className="text-[32px] md:text-[44px] font-extrabold text-secondary leading-[1.15] tracking-tight">
              Удобная платформа{" "}
              <span className="text-primary">для обучения</span>
            </h2>
            <p className="mt-5 text-[18px] text-gray-500 leading-relaxed">
              Расписание, задания, тесты и аналитика — всё в одном месте.
            </p>
            <div className="mt-8 space-y-3">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3.5 p-3 rounded-xl hover:bg-primary/5 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {f.icon}
                  </div>
                  <span className="text-[16px] font-medium text-secondary">{f.text}</span>
                </motion.div>
              ))}
            </div>
            <button className="mt-8 inline-flex items-center gap-2 text-primary font-semibold text-[15px] hover:gap-3 transition-all">
              Подробнее о платформе
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-[28px] p-8 md:p-12">
              <div className="bg-white rounded-[20px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden">
                <div className="bg-gray-50 px-5 py-3 flex items-center gap-2 border-b border-gray-100">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="ml-3 text-[12px] text-gray-400 font-mono">LMS Dashboard</span>
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-[12px] font-bold">М</div>
                      <div>
                        <div className="text-[14px] font-semibold text-secondary">Математика</div>
                        <div className="text-[12px] text-gray-400">Тема 12</div>
                      </div>
                    </div>
                    <div className="text-[14px] font-bold text-accent-green">85%</div>
                  </div>
                  <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-[12px] font-bold">Р</div>
                      <div>
                        <div className="text-[14px] font-semibold text-secondary">Русский язык</div>
                        <div className="text-[12px] text-gray-400">Тема 8</div>
                      </div>
                    </div>
                    <div className="text-[14px] font-bold text-accent-green">72%</div>
                  </div>
                  <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center text-[12px] font-bold">Ф</div>
                      <div>
                        <div className="text-[14px] font-semibold text-secondary">Физика</div>
                        <div className="text-[12px] text-gray-400">Тема 5</div>
                      </div>
                    </div>
                    <div className="text-[14px] font-bold text-primary">91%</div>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <div className="p-4 bg-primary/5 rounded-xl">
                    <div className="text-[12px] font-semibold text-gray-500 mb-2.5">Прогресс подготовки</div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-primary h-2.5 rounded-full w-[72%]" />
                    </div>
                    <div className="text-right text-[12px] text-primary font-bold mt-1.5">72%</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
