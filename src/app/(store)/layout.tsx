import type { PropsWithChildren } from "react";

import { MainLayout } from "@/components/shared/layout/main-layout";

export default function StoreLayout({ children }: PropsWithChildren) {
  return <MainLayout>{children}</MainLayout>;
}
