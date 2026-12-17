import "./globals.css";
import Shell from "@/components/Shell";
export const metadata = { title: "LifeThread - Blood Donation" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="light"><body><Shell>{children}</Shell></body></html>;
}
