import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { ThemeToggle } from './ThemeToggle';
import { APP_TITLE } from '../config/app';
import { useTheme } from '../hooks/useTheme';

function stringToHsl(name: string | undefined) {
  const s = (name || 'user').toLowerCase();
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = s.charCodeAt(i) + ((hash << 5) - hash);
    hash |= 0;
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 65%, 45%)`;
}

function UserAvatar() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [imgError, setImgError] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const name = auth?.user?.name || auth?.user?.email || 'User';
  const initial = (name || 'U').trim().charAt(0).toUpperCase();
  const bg = useMemo(() => stringToHsl(name), [name]);
  const src = auth?.user?.image || '';
  const light = theme === 'light';

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        aria-label="Account menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={
          light
            ? 'flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-white text-sm font-semibold text-zinc-800 shadow-sm hover:bg-zinc-50'
            : 'flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-zinc-600 text-sm font-semibold text-white'
        }
        style={{ backgroundColor: src && !imgError ? undefined : bg }}
      >
        {src && !imgError ? (
          <img
            src={src}
            alt={name}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span>{initial}</span>
        )}
      </button>
      {open && (
        <div
          className={
            light
              ? 'absolute right-0 z-50 mt-2 w-44 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg'
              : 'absolute right-0 z-50 mt-2 w-44 rounded-xl border border-zinc-700 bg-zinc-900 p-1 shadow-xl'
          }
        >
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              navigate('/settings/account');
            }}
            className={
              light
                ? 'w-full rounded-lg px-3 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-100'
                : 'w-full rounded-lg px-3 py-2 text-left text-sm text-zinc-200 hover:bg-zinc-800'
            }
          >
            Account
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              navigate('/settings/payment');
            }}
            className={
              light
                ? 'w-full rounded-lg px-3 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-100'
                : 'w-full rounded-lg px-3 py-2 text-left text-sm text-zinc-200 hover:bg-zinc-800'
            }
          >
            Billing
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              void auth?.logout();
            }}
            className={
              light
                ? 'w-full rounded-lg px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50'
                : 'w-full rounded-lg px-3 py-2 text-left text-sm text-rose-400 hover:bg-zinc-800'
            }
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export default function NavBar() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const { theme } = useTheme();
  const light = theme === 'light';

  return (
    <header className="flex items-center justify-between gap-3 py-2">
      <button
        type="button"
        onClick={() =>
          navigate(auth?.isAuthenticated ? '/settings/account' : '/home')
        }
        className={`text-lg font-semibold tracking-tight ${
          light ? 'text-zinc-900' : 'text-zinc-50'
        }`}
      >
        {APP_TITLE}
      </button>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        {auth?.isAuthenticated ? (
          <UserAvatar />
        ) : (
          <button
            type="button"
            onClick={() => navigate('/auth')}
            className="rounded-lg bg-amber-500 px-3 py-1.5 text-sm font-medium text-zinc-950 hover:bg-amber-400"
          >
            Sign in
          </button>
        )}
      </div>
    </header>
  );
}
