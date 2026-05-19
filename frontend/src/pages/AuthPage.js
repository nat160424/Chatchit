import React, { useState } from 'react';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import logo from '../assets/images/logo.png';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-auth-gradient p-4 transition-colors duration-300">
      <div className="w-full max-w-lg rounded-3xl border border-line/80 bg-surface/95 p-6 shadow-elevated backdrop-blur-md sm:p-10">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-muted shadow-card ring-1 ring-accent/20">
            <img src={logo} alt="ChatChit" className="h-14 w-14 rounded-xl object-cover" />
          </div>
          <h1 className="mb-2 font-bangers-regular text-3xl tracking-wide text-ink sm:text-4xl">ChatChit</h1>
          <p className="font-display text-ink-muted">Trò chuyện an toàn</p>
        </div>

        {isLogin ? <LoginForm onToggleForm={toggleForm} /> : <RegisterForm onToggleForm={toggleForm} />}

        <div className="mt-10 grid grid-cols-3 gap-3 text-center sm:gap-4">
          <div className="rounded-2xl border border-line/60 bg-chat/40 p-3 shadow-soft transition-shadow hover:shadow-card">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-accent-muted">
              <svg className="h-4 w-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="mb-0.5 text-xs font-semibold text-ink sm:text-sm">Bảo mật</h3>
            <p className="text-2xs text-ink-muted sm:text-xs">Mã hóa đầu cuối</p>
          </div>

          <div className="rounded-2xl border border-line/60 bg-chat/40 p-3 shadow-soft transition-shadow hover:shadow-card">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-coral-soft">
              <svg className="h-4 w-4 text-coral" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="mb-0.5 text-xs font-semibold text-ink sm:text-sm">Nhanh</h3>
            <p className="text-2xs text-ink-muted sm:text-xs">Thời gian thực</p>
          </div>

          <div className="rounded-2xl border border-line/60 bg-chat/40 p-3 shadow-soft transition-shadow hover:shadow-card">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-accent-muted">
              <svg className="h-4 w-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="mb-0.5 text-xs font-semibold text-ink sm:text-sm">Riêng tư</h3>
            <p className="text-2xs text-ink-muted sm:text-xs">Bạn kiểm soát dữ liệu</p>
          </div>
        </div>
      </div>
    </div>
  );
}
