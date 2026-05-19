import { EmergencyBar } from "./EmergencyBar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileStickyBar } from "./MobileStickyBar";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bone text-ink antialiased">
      <EmergencyBar />
      <Header />
      <main className="pb-20 lg:pb-0">{children}</main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
