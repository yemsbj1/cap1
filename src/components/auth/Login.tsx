'use client';

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import Image from 'next/image';
import { mockAccounts } from '../mockData/MockData';
import Header from '../header/Header';

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userAccount = mockAccounts.find(account => account.holder.username === username);
    if (!userAccount) {
      setError('User not found');
      return;
    }
    if (userAccount.holder.password !== password) {
      setError('Invalid password');
      return;
    }
    // Store user data in localStorage
    localStorage.setItem('loggedInUser', JSON.stringify(userAccount));
    router.push('/dashboard');
  };

  return (
    <div className="h-screen bg-[#f3f3f3] relative">
      <Header />
      <div className="p-4">
        <div className="bg-white mx-auto border shadow rounded-xl w-full p-5 py-10">
          <div className="mb-2 flex items-center justify-center text-[30px] text-center">
            <Image src="https://i.imgur.com/kdJ1aRN.png" width={200} height={200} className="w-[175px] h-[61px]" alt="logo" />
          </div>
          <p className="text-center">Sign In</p>
          <div className="mt-3">{error && <p className="text-[20px] text-center mx-auto max-w-[200px] rounded-md flex items-center justify-center text-red-600">{error}</p>}</div>
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-6">
              <div className="flex relative flex-col gap-1">
                <label htmlFor="Username" className="font-semibold text-[16px]">
                  Username
                </label>
                <input type="text" value={username} className="p-4 py-3 rounded bg-transparent border border-gray-600 outline-none" onChange={e => setUsername(e.target.value)} />
              </div>
              <div className="flex relative flex-col gap-1">
                <label htmlFor="password" className="font-semibold text-[16px]">
                  Password
                </label>
                <input type="password" value={password} className="p-4 py-3 rounded bg-transparent border border-gray-600 outline-none" onChange={e => setPassword(e.target.value)} />
              </div>
              <div className="flex relative gap-3">
                <input type="checkbox" className="w-6 h-6" />
                <label htmlFor="Remember Me" className="text-[16px]">
                  Remember Me
                </label>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-2 mt-10">
              <button type="submit" className="p-4 rounded bg-[#0070A8] w-full text-white font-semibold">
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="w-full min-h-[70px] bg-white absolute bottom-0 z-50 flex items-center justify-between px-[10px] p-[20px]">
        <p className="text-sm text-[#22262A] text-center">Copyright © 2025</p>
        <Image src="https://i.imgur.com/W7JgrEO.jpeg" width={200} height={200} className="w-[100px]" alt="logo" />
      </div>
    </div>
  );
}
