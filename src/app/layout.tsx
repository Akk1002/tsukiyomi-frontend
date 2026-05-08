import "./globals.css";
import Navbar from './../components/Header';

export default function RootLayout({ children }: any) {
  return (
    <html lang="ru">
      <body>
        <Navbar />
        <main >{children}</main>
      </body>
    </html>
  );
}