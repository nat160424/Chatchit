import React, { useState } from 'react';
import {
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
  ShieldCheckIcon,
  Bars3Icon,
  SunIcon,
  MoonIcon,
} from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import logo from '../../assets/images/logo.png';

export default function Header({ onMenuClick }) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const handleLogout = async () => {
    await logout();
    setShowUserMenu(false);
  };

  return (
    <header className="header-bar relative z-30">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-xl p-2 text-ink-muted transition-all duration-200 hover:bg-row-hover hover:text-ink md:hidden"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-accent-muted shadow-soft ring-1 ring-line/60 sm:h-10 sm:w-10">
            <img src={logo} alt="ChatChit" className="h-9 w-9 object-cover sm:h-10 sm:w-10" />
          </div>
          <h1 className="truncate font-bangers-regular text-xl tracking-wide text-ink sm:text-2xl">ChatChit</h1>
          <div className="hidden items-center gap-1.5 rounded-xl bg-accent-muted/90 px-2.5 py-1.5 shadow-soft ring-1 ring-accent/15 md:flex">
            <ShieldCheckIcon className="h-4 w-4 text-accent" />
            <span className="text-xs font-semibold text-accent">E2EE</span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl p-2 text-ink-muted transition-all duration-300 ease-out hover:bg-row-hover hover:text-accent"
            title={isDark ? 'Chế độ sáng' : 'Chế độ tối'}
            aria-label={isDark ? 'Chế độ sáng' : 'Chế độ tối'}
          >
            {isDark ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 rounded-xl px-2 py-2 text-ink-muted transition-all duration-200 hover:bg-row-hover hover:text-ink sm:px-3"
            >
              <UserCircleIcon className="h-6 w-6 shrink-0" />
              <span className="hidden max-w-[10rem] truncate text-sm font-medium text-ink lg:inline">{user?.username}</span>
              <svg
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${showUserMenu ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showUserMenu && (
              <>
                <button
                  type="button"
                  aria-label="Đóng menu"
                  className="fixed inset-0 z-40 cursor-default bg-transparent"
                  onClick={() => setShowUserMenu(false)}
                />
                <div className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-line bg-surface py-1 shadow-elevated">
                <div className="border-b border-line px-4 py-3">
                  <p className="truncate text-sm font-semibold text-ink">{user?.username}</p>
                  <p className="text-xs text-ink-muted">Đang hoạt động</p>
                </div>

                <button
                  type="button"
                  className="flex w-full cursor-not-allowed items-center gap-2 px-4 py-2.5 text-left text-sm text-ink-muted opacity-60"
                  disabled
                >
                  <Cog6ToothIcon className="h-4 w-4" />
                  <span>Cài đặt</span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-danger transition-colors duration-200 hover:bg-danger/10"
                >
                  <ArrowRightOnRectangleIcon className="h-4 w-4" />
                  <span>Đăng xuất</span>
                </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
