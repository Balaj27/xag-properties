import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { CallToAction } from "@/components/sections/CallToAction";

export function DetailShell({
  children,
  template,
}: {
  children: ReactNode;
  template: "team" | "blog" | "properties";
}) {
  return (
    <div data-template-page={template}>
      <link rel="stylesheet" href="/template/fonts.css" precedence="fonts" />
      <link
        rel="stylesheet"
        href={`/template/${template}.css`}
        precedence="template"
      />
      <SiteHeader light />
      <main id="main-content">
        {children}
        <CallToAction />
      </main>
      <SiteFooter />
    </div>
  );
}
