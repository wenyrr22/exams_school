"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const kpis = [
  { value: "76.4", label: "Средний балл ЕГЭ" },
  { value: "92%", label: "Поступают в вузы" },
  { value: "98%", label: "Рекомендуют друзьям" },
  { value: "4.8", label: "Рейтинг на отзыв" },
];

export default function Hero() {
  return (
    <section className="relative pt-[140px] pb-16 md:pt-[160px] md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h1 className="text-[40px] sm:text-[48px] lg:text-[64px] font-extrabold text-secondary leading-[1.1] tracking-tight">
              Поступай туда,{" "}
              <span className="text-primary">куда мечтаешь</span>
            </h1>
            <p className="mt-6 text-[18px] text-gray-500 max-w-[480px] leading-relaxed">
              Эффективная подготовка к ЕГЭ и ОГЭ с личным планом обучения
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#trial"
                className="inline-flex items-center px-7 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-orange-600 transition-all shadow-[0_4px_16px_rgba(255,107,44,0.3)] hover:shadow-[0_6px_24px_rgba(255,107,44,0.4)]"
              >
                Записаться на пробный урок
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center px-7 py-3.5 bg-white text-secondary font-semibold rounded-full border border-gray-200 hover:border-primary hover:text-primary transition-all"
              >
                Пробный урок бесплатно
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[500px]">
              <div className="relative rounded-[24px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
                <Image
                  src="/images/student.png"
                  alt="Ученик"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-5 -left-5 w-20 h-20 bg-primary/10 rounded-2xl -z-10" />
              <div className="absolute -top-5 -right-5 w-28 h-28 bg-primary/5 rounded-full -z-10" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {kpis.map((kpi, i) => (
            <div
              key={i}
              className="bg-white rounded-[20px] p-5 text-center border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow"
            >
              <div className="text-[32px] md:text-[36px] font-extrabold text-primary leading-none">
                {kpi.value}
              </div>
              <div className="mt-2 text-[14px] text-gray-500">{kpi.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
