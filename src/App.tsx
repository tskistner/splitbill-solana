import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header } from '@/components/Header';
import { ToastProvider } from '@/hooks/useToast';
import { HomePage } from '@/pages/HomePage';
import { AppWalletProvider } from '@/providers/AppWalletProvider';

export function App() {
  return (
    <AppWalletProvider>
      <ToastProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-slate-950 text-slate-100">
            <Header />
            <Routes>
              <Route path="/" element={<HomePage />} />
            </Routes>
          </div>
        </BrowserRouter>
      </ToastProvider>
    </AppWalletProvider>
  );
}
