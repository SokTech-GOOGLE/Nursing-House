'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/app/hooks/useAuth'; // We will create this hook

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-indigo-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/">
          <h1 className="text-3xl font-bold font-poppins">Nursing House</h1>
        </Link>
        <div>
          {user ? (
            <div className="flex items-center">
              <span className="mr-4 font-inter">Welcome, {user.email}</span>
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login">
              <p className="bg-white text-indigo-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                Login / Sign Up
              </p>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
