import { useState, useEffect } from 'react';
import Header from './components/Header';
import Experience from './components/Experience';
import Education from './components/Education';
import Hobbies from './components/Hobbies';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const hour = new Date().getHours();

    if (hour >= 7 && hour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  function toggleTheme() {
    setTheme(prevTheme =>
      prevTheme === 'light' ? 'dark' : 'light'
    );
  }

  return (
    <div
      className={`min-h-screen p-4 sm:p-10 flex justify-center transition-colors duration-300 ${
        theme === 'light' ? 'bg-slate-100' : 'bg-slate-950'
      }`}
    >
      <div className="max-w-3xl w-full flex flex-col gap-6">
        <button
          onClick={toggleTheme}
          className={`self-end px-4 py-2 rounded-xl font-semibold transition-colors ${
            theme === 'light'
              ? 'bg-slate-900 text-white hover:bg-slate-700'
              : 'bg-yellow-400 text-slate-900 hover:bg-yellow-300'
          }`}
        >
          {theme === 'light' ? '🌙 Темна тема' : '☀️ Світла тема'}
        </button>
        <Header />
        <main className="flex flex-col gap-6">
          <Experience />
          <Education />
          <Hobbies />
          <div className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>
            <Reviews />
          </div>
        </main>
        <Footer />
        <ContactForm />
      </div>
    </div>
  );
}

export default App;