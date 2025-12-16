import React, { useState, useEffect } from 'react';
import { Plane, MapPin, Globe, Users, Calendar, CreditCard, Award, Check } from 'lucide-react';

export default function TravelEnglishCourse() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const modules = [
    { title: "Аэропорт без стресса", desc: "Регистрация, паспортный контроль, вопросы на таможне — всё на английском.", result: "Уверенность уже в первые часы за границей." },
    { title: "В отеле: заселение и помощь", desc: "Как попросить сменить номер, вызвать уборку или спросить про Wi-Fi.", result: "Практика вежливых фраз и повседневной лексики." },
    { title: "Кафе и рестораны", desc: "Заказ еды, вопросы про аллергены, счёт и чаевые.", result: "Развитие гастрономического словаря и уверенности в общении." },
    { title: "На улице: ориентирование и просьбы", desc: "Как спросить дорогу, вызвать такси или найти аптеку.", result: "Понимание устной речи и произношения в реальных ситуациях." },
    { title: "Экстренные случаи", desc: "Потеря вещей, болезнь, помощь полиции — всё это на английском.", result: "Важные фразы, которые могут спасти отпуск." },
    { title: "Туризм и развлечения", desc: "Покупка билетов, экскурсии, общение с гидами, музеи и парки.", result: "Погружение в культурный контекст через язык." },
    { title: "Дружба в путешествиях", desc: "Как познакомиться с другими детьми или подростками за границей.", result: "Игровая практика диалогов и неформального общения." },
    { title: "Дипломный проект", desc: "«Мой идеальный отпуск» — ребёнок планирует воображаемое путешествие и представляет его на английском.", result: "Развитие связной речи и творческого самовыражения." }
  ];

  const benefits = [
    "Акцент на практическую, живую речь, а не на грамматику ради грамматики",
    "Все ситуации — из реальной жизни путешественника",
    "Интерактивные задания: ролевые игры, аудиоситуации, мини-квесты",
    "Ребёнок выходит на уровень A2–B1 (Pre-Intermediate) за курс"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(6,182,212,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(251,146,60,0.3) 0%, transparent 50%)',
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-32 text-center">
          <Plane className="w-12 h-12 mx-auto text-cyan-400 mb-8 animate-pulse" />
          <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-cyan-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
            Английский для путешествий
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Мечтаете свободно общаться за границей — от заказа кофе до поиска утраченного чемодана?
            Этот курс научит вашего ребёнка реальному разговорному английскому.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">Программа курса</h2>
        <div className="grid gap-6">
          {modules.map((m, i) => (
            <div key={i} className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-orange-500 font-bold">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{m.title}</h3>
                  <p className="text-slate-300 mb-2">{m.desc}</p>
                  <div className="flex items-start gap-2 text-cyan-400">
                    <Check className="w-5 h-5 mt-1" />
                    <span>{m.result}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24 text-center">
        <h2 className="text-4xl font-bold mb-8">Почему этот курс особенный?</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {benefits.map((b, i) => (
            <div key={i} className="bg-slate-800/60 rounded-xl p-6 border border-yellow-500/30">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-slate-900" />
                </div>
                <p>{b}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="px-14 py-5 text-xl font-bold rounded-full bg-gradient-to-r from-cyan-500 to-orange-500 hover:scale-105 transition">
          Записаться на курс
        </button>
      </div>
    </div>
  );
}