"use client";

import { I18nextProvider } from "react-i18next";
import { Toaster } from "@/components/ui/toaster";
import i18n from "@/src/i18n";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <I18nextProvider i18n={i18n}>
      {children}
      <Toaster />
    </I18nextProvider>
  );
}
