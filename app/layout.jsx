import './globals.css';
import Navbar from '@/components/Navbar';
import { AuthProvider } from '@/lib/AuthContext';

export const metadata = {
  title: 'SkillBridge — Skill Gap Mapping Platform',
  description: 'Real-time intelligence platform bridging education and industry skill demands.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <main style={{ paddingTop: 60 }}>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
