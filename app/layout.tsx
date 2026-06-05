import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Tanmay Dental Clinic | Premium Dental Care in Palanpur',
  description: 'Advanced Dental Treatments, Modern Technology, and Personalized Care for Every Patient at Tanmay Dental Clinic, Palanpur.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
