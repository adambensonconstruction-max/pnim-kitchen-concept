import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "פְּנִים | חידוש מטבחים מדויק",
  description: "בודקים מה באמת נכון למטבח הקיים לפני שמחליפים הכול.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="he" dir="rtl"><body>{children}</body></html>;
}
