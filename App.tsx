import React from 'react';
import PortfolioDisplay from './components/PortfolioDisplay';
import { GithubIcon, LinkedinIcon, MailIcon, FacebookIcon, InstagramIcon, YouTubeIcon } from './components/icons';
import { PROFILE_DATA } from './constants';

const App: React.FC = () => {

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href');
    if (!targetId) return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col text-gray-300 font-poppins">
      <header className="w-full sticky top-0 bg-gray-900/80 backdrop-blur-sm z-50">
        <div className="container mx-auto px-4 md:px-8 py-6 flex justify-between items-center">
          <a href="#home" onClick={handleNavClick} className="text-2xl font-bold text-white tracking-wider cursor-pointer">
            {PROFILE_DATA.name.split(' ')[0]} <span className="text-rose-500">{PROFILE_DATA.name.split(' ')[1]}</span>
          </a>
          <nav className="hidden md:flex items-center space-x-8 text-sm">
             <a href="#home" onClick={handleNavClick} className="cursor-pointer hover:text-rose-500 transition-colors">Home</a>
             <a href="#about" onClick={handleNavClick} className="cursor-pointer hover:text-rose-500 transition-colors">About</a>
             <a href="#skills" onClick={handleNavClick} className="cursor-pointer hover:text-rose-500 transition-colors">Skills</a>
             <a href="#experience" onClick={handleNavClick} className="cursor-pointer hover:text-rose-500 transition-colors">Experience</a>
             <a href="#testimonials" onClick={handleNavClick} className="cursor-pointer hover:text-rose-500 transition-colors">Testimonials</a>
             <a href="#projects" onClick={handleNavClick} className="cursor-pointer hover:text-rose-500 transition-colors">Projects</a>
             <a href="#contact" onClick={handleNavClick} className="cursor-pointer hover:text-rose-500 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 md:px-8 py-12">
        <div className="w-full">
          <PortfolioDisplay />
        </div>
      </main>

       <footer className="text-center py-6 text-gray-500 text-xs">
         <div className="flex justify-center space-x-4 mb-2">
             <a href={PROFILE_DATA.contact.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-500 transition-colors">
                <GithubIcon className="w-5 h-5" />
             </a>
             <a href={PROFILE_DATA.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-500 transition-colors">
                <LinkedinIcon className="w-5 h-5" />
             </a>
              <a href={PROFILE_DATA.contact.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-500 transition-colors">
                <FacebookIcon className="w-5 h-5" />
             </a>
             <a href={PROFILE_DATA.contact.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-500 transition-colors">
                <InstagramIcon className="w-5 h-5" />
             </a>
             <a href={PROFILE_DATA.contact.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-500 transition-colors">
                <YouTubeIcon className="w-5 h-5" />
             </a>
             <a href={`mailto:${PROFILE_DATA.contact.email}`} className="text-gray-400 hover:text-rose-500 transition-colors">
                <MailIcon className="w-5 h-5" />
             </a>
          </div>
        <p>&copy; {new Date().getFullYear()} Otis Valentine. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;