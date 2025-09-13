import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import french from "../assets/fr-flag.png.png"; 
import english from "../assets/us-flag.png.png"; 
const languages = [
  { code: 'en', label: 'English', flag: english },
  { code: 'fr', label: 'Français', flag:french }, 
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLang = languages.find(lang => lang.code === i18n.language) || languages[0];

  const handleLanguageChange = (code: string) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-right cursor-pointer">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex justify-center items-center space-x-3 w-full px-2 py-2 bg-gray-200 rounded-md shadow-sm hover:bg-gray-300"
      >
        <img src={currentLang.flag} alt={currentLang.label}  />
        <span >{currentLang.label}</span>
        <svg
          className="w-4 h-4"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.063a.75.75 0 111.08 1.04l-4.25 4.65a.75.75 0 01-1.08 0l-4.25-4.65a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 px-2 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg z-[9999]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className="w-[8em] px-3 py-2  text-left text-sm  flex items-center space-x-2"
            >
              <img src={lang.flag} alt={lang.label} />
              <span className="w-[31px] h-[20px]">{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
