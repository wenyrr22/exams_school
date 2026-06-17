"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const teachers = [
  {
    name: "Анна Петрова",
    subject: "Математика",
    experience: "8 лет опыта",
    rating: "4.9",
    photo: "/images/teacher_1.png",
  },
  {
    name: "Игорь Серов",
    subject: "Физика",
    experience: "12 лет опыта",
    rating: "4.8",
    photo: "/images/teacher_2.png",
  },
  {
    name: "Мария Иванова",
    subject: "Русский язык",
    experience: "10 лет опыта",
    rating: "4.9",
    photo: "/images/teacher_3.png",
  },
  {
    name: "Дмитрий Козлов",
    subject: "Обществознание",
    experience: "6 лет опыта",
    rating: "4.7",
    photo: "/images/teacher_4.png",
  },
];

export default function Teachers() {
  return (
    <section id="teachers" className="py-[80px] md:py-[140px] bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-[32px] md:text-[44px] font-extrabold text-secondary tracking-tight">
            Преподаватели
          </h2>
          <p className="mt-4 text-[18px] text-gray-500 max-w-lg mx-auto">
            Профессиональные педагоги с проверенным опытом
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {teachers.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-[20px] overflow-hidden border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-300 group"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={t.photo}
                  alt={t.name}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="text-[17px] font-bold text-secondary">{t.name}</h3>
                <p className="text-primary font-medium text-[14px]">{t.subject}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[13px] text-gray-400">{t.experience}</span>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-[14px] font-bold text-secondary">{t.rating}</span>
                  </div>
                </div>
                <button className="mt-4 w-full py-2.5 bg-gray-50 text-secondary text-[13px] font-semibold rounded-xl hover:bg-primary hover:text-white transition-colors">
                  Подробнее
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
