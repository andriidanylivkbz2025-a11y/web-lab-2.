import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import Education from './components/Education';
import Skills from './components/Skills';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const hour = new Date().getHours();
    const initialTheme = hour >= 7 && hour < 21 ? 'light' : 'dark';
    setTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased transition-colors duration-200">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <About />
          <Experience />
          <Reviews />
          <Education />
          <Skills />
        </main>
        <Footer />
        <ContactForm />
      </div>
    </div>
  );
}

export default App;
