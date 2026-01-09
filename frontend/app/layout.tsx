import type { Metadata } from 'next';
import { ReduxProvider } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'PrimeTrade - Task Management',
  description: 'Streamlined task management for productive teams',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
