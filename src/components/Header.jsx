import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/http.js';

export default function Header({ user, setUser }) {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
    navigate('/');
  };

  return (
    <header className="flex items-center justify-between py-4">
      <div className="flex gap-3">
        {/* Слева: Sign in (слева) и Sign up (справа) */}
        <Link className="btn" to="/signin">Sign in</Link>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>Sign up</button>
      </div>

      {user && (
        <div className="flex items-center gap-3">
          <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-full border border-slate-700" />
          <span className="text-sm">{user.name || user.email}</span>
          <button className="btn" onClick={logout}>Logout</button>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
          <div className="card w-full max-w-md">
            <h3 className="text-lg font-semibold mb-2">Регистрация</h3>
            <p className="text-slate-400 mb-4">В этой версии регистрация через OAuth. Используйте провайдеры на странице Sign in.</p>
            <div className="flex justify-end">
              <button className="btn btn-primary" onClick={() => setShowModal(false)}>Ок</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}