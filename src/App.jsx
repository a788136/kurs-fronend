import React, { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import { api } from './api/http.js';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/auth/me')
      .then(({ data }) => {
        if (data.authenticated) setUser(data.user);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      <div className="header">
        <div className="container">
          <Header user={user} setUser={setUser} />
        </div>
      </div>
      <main className="container py-8">
        {loading ? (
          <p className="text-slate-400">Загрузка...</p>
        ) : user ? (
          <div className="card flex items-center gap-4">
            <img src={user.avatar} alt="avatar" className="w-16 h-16 rounded-full border border-slate-700" />
            <div>
              <h1 className="text-2xl font-semibold">Привет, {user.name || user.email || 'пользователь'} 👋</h1>
              <p className="text-slate-400 text-sm">Вы успешно вошли через OAuth.</p>
            </div>
          </div>
        ) : (
          <div className="card">
            <h1 className="text-2xl font-semibold">Домашняя страница</h1>
            <p className="text-slate-400 mt-2">Нажмите Sign in вверху, чтобы войти через Google или GitHub.</p>
          </div>
        )}
      </main>
    </div>
  );
}