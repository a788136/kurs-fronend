import React from 'react';
import { API_URL } from '../api/http.js';

export default function SignIn() {
  return (
    <div className="container py-10">
      <div className="card max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-6">Вход</h2>
        <form className="space-y-3">
          <input type="email" placeholder="Email" disabled className="input" />
          <input type="password" placeholder="Пароль" disabled className="input" />
          <button disabled className="btn w-full opacity-60 cursor-not-allowed">Войти</button>
        </form>
        <div className="divider">or Continue with Google</div>
        <a className="btn btn-primary w-full text-center" href={`${API_URL}/auth/google`}>Continue with Google</a>
        <div className="divider">or Continue with GitHub</div>
        <a className="btn w-full text-center" href={`${API_URL}/auth/github`}>Continue with GitHub</a>
      </div>
    </div>
  );
}