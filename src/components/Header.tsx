"use client";

import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
  const { isAuthenticated, user, login, logout } = useAuth();

  return (
    <header className="flex items-center justify-between whitespace-nowrap bg-white/95 backdrop-blur-md dark:bg-[#1a2c2e]/95 px-6 md:px-10 py-4 sticky top-0 z-50 transition-all duration-300 border-b border-gray-100 dark:border-gray-800">
      <nav className="flex items-center gap-8">
        <a className="text-[#111718] dark:text-gray-200 hover:text-primary transition-colors text-sm font-semibold" href="#">Rent</a>
        <a className="text-[#111718] dark:text-gray-200 hover:text-primary transition-colors text-sm font-semibold" href="#">Buy</a>
        <a className="text-[#111718] dark:text-gray-200 hover:text-primary transition-colors text-sm font-semibold" href="#">FAQ</a>
      </nav>
      
      <div className="flex items-center gap-4 text-[#111718] dark:text-white">
        <div className="size-9 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-4xl">real_estate_agent</span>
        </div>
        <h2 className="text-[#111718] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] font-display">Tέλεια Κύπρος</h2>
      </div>
      
      <div className="flex items-center gap-8">
        <a className="text-[#111718] dark:text-gray-200 hover:text-primary transition-colors text-sm font-semibold" href="#">Support</a>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <img
                src={user?.photoUrl}
                alt={user?.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
              />
              <button 
                onClick={logout}
                className="flex min-w-[80px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 text-[#111718] dark:text-white text-sm font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={login}
              className="flex min-w-[80px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 text-[#111718] dark:text-white text-sm font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span>Sign in</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
