import { ReactNode } from 'react';
import Header, { type PageKey } from '../Header/Header';
import Footer from '../Footer/Footer';

interface LayoutProps {
  current: PageKey;
  children: ReactNode;
}

export const Layout = ({ current, children }: LayoutProps) => (
  <div className="flex min-h-screen flex-col bg-white font-sans text-ink">
    <Header current={current} />
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);

export default Layout;
