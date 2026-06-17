"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Базовый",
    price: "2 990",
    period: "/ мес",
    features: [
      "2–3 занятия в неделю",
      "Доступ к видеоурокам",
      "Домашние задания",
      "Чат с куратором",
    ],
    popular: false,
  },
  {
    name: "Стандарт",
    price: "4 990",
    period: "/ мес",
    features: [
      "3–4 занятия в неделю",
      "Проверка ДЗ",
      "Чат с преподавателем",
      "Пробные экзамены",
      "Прогресс-отчёты",
    ],
    popular: true,
  },
  {
    name: "Премиум",
    price: "7 990",
    period: "/ мес",
    features: [
      "Индивидуальный план",
      "Приоритет преподавателя",
      "Пробные экзамены",
      "Персональный куратор",
      "Подготовка к олимпиадам",
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-[80px] md:py-[140px] bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-[32px] md:text-[44px] font-extrabold text-secondary tracking-tight">
            Тарифы
          </h2>
          <p className="mt-4 text-[18px] text-gray-500 max-w-lg mx-auto">
            Выберите подходящий план подготовки
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-[24px] p-7 transition-all duration-300 ${
                plan.popular
                  ? "bg-white border-2 border-primary shadow-[0_20px_60px_rgba(255,107,44,0.15)]"
                  : "bg-white border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)]"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white text-[12px] font-bold px-5 py-1 rounded-full shadow-[0_4px_12px_rgba(255,107,44,0.3)]">
                  Рекомендуем
                </div>
              )}
              <h3 className="text-[20px] font-bold text-secondary">{plan.name}</h3>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-[40px] font-extrabold text-primary leading-none">
                  {plan.price}
                </span>
                <span className="text-gray-400 text-[14px]">{plan.period}</span>
              </div>
              <ul className="mt-6 space-y-3.5">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3 text-[15px] text-gray-600">
                    <svg className="w-5 h-5 text-accent-green shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-7 w-full py-3.5 rounded-full font-semibold text-[15px] transition-all duration-300 ${
                  plan.popular
                    ? "bg-primary text-white hover:bg-orange-600 shadow-[0_4px_16px_rgba(255,107,44,0.3)] hover:shadow-[0_6px_24px_rgba(255,107,44,0.4)]"
                    : "bg-gray-50 text-secondary hover:bg-primary hover:text-white"
                }`}
              >
                Выбрать
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
