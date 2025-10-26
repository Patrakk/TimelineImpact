import React, { useState } from 'react'
import Timeline from './components/Timeline'
import Lenis from 'lenis'

function App() {
  const lenis = new Lenis({
    autoRaf: true,
  });

  const [theme, setTheme] = useState('light')

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <main className="min-h-screen bg-gray-light">
      <Timeline theme={theme} toggleTheme={toggleTheme}/>
    </main>
  )
}

export default App
