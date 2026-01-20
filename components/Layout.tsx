
import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="altar-gradient text-white py-6 shadow-lg">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-amber-500 p-2 rounded-full">
              <i className="fas fa-om text-xl text-brown-900"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">AltarSpace AI</h1>
              <p className="text-xs text-amber-200 uppercase tracking-widest">Kiến tạo không gian thờ Việt</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#" className="hover:text-amber-400 transition">Trang chủ</a>
            <a href="#" className="hover:text-amber-400 transition">Mẫu thiết kế</a>
            <a href="#" className="hover:text-amber-400 transition">Hướng dẫn</a>
          </nav>
        </div>
      </header>
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-stone-900 text-stone-400 py-8 text-center text-sm border-t border-stone-800">
        <div className="container mx-auto px-4">
          <p>© 2024 AltarSpace AI - Giải pháp phối cảnh đồ thờ thông minh.</p>
          <p className="mt-2 text-stone-600">Ứng dụng sử dụng công nghệ Gemini AI để tạo hình ảnh.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
