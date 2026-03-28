import type { PropsWithChildren } from "react";

import { AnnouncementBar } from "@/components/shared/layout/announcement-bar";
import { Footer } from "@/components/shared/layout/footer";
import { Header } from "@/components/shared/layout/header";

export function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen">
      <AnnouncementBar />
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </div>
  );
}
