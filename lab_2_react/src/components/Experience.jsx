export default function Experience() {
  return (
    <section className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 transition-all duration-300 hover:border-blue-400 hover:shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-500 pb-2 mb-4">
        Досвід та проєкти
      </h2>
      <ul className="space-y-3">
        <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-700 transition-colors hover:bg-blue-50">
          <strong className="text-blue-600">Лабораторна робота №1:</strong> Верстка резюме на HTML.
        </li>
        <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-700 transition-colors hover:bg-blue-50">
          <strong className="text-blue-600">Лабораторна робота №2:</strong> Розробка додатка на React + Vite.
        </li>
        <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-700 transition-colors hover:bg-blue-50">
          <strong className="text-blue-600">Лабораторна робота №3:</strong> Робота з CSS та інтеграція Tailwind CSS у React-проєкт.
        </li>
      </ul>
    </section>
  );
}