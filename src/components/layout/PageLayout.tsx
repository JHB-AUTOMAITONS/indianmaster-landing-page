import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Seo from "@/components/seo/Seo";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

interface PageLayoutProps {
  /** H1 text. */
  title: string;
  /** Short description shown under the H1. */
  description: string;
  /** Small label above the H1. */
  eyebrow?: string;
  /** Route path, used for canonical URL and breadcrumb. */
  path: string;
  /** Document <title>. */
  seoTitle: string;
  /** Meta description. */
  seoDescription: string;
  /** Robots directive (defaults to "index, follow"). */
  robots?: string;
  /** Extra line under the description, e.g. "Last updated: …". */
  meta?: ReactNode;
  /** "document" = narrow reading column for legal pages; "wide" = marketing/utility pages. */
  width?: "document" | "wide";
  /** Full-width content rendered after the main container (e.g. an existing landing section). */
  afterMain?: ReactNode;
  children: ReactNode;
}

/**
 * Shared layout for all standalone pages: existing navbar, breadcrumb,
 * page header, content container and existing footer.
 */
const PageLayout = ({
  title,
  description,
  eyebrow,
  path,
  seoTitle,
  seoDescription,
  robots,
  meta,
  width = "wide",
  afterMain,
  children,
}: PageLayoutProps) => {
  const maxWidth = width === "document" ? "max-w-5xl" : "max-w-6xl";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Seo title={seoTitle} description={seoDescription} path={path} robots={robots} />
      <Navbar />

      <header className="gradient-hero border-b border-border/60 pt-24 pb-8 sm:pt-28 sm:pb-10">
        <div className={cn("container mx-auto px-6", maxWidth)}>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {eyebrow && (
            <p className="mt-5 font-body text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
          )}
          <h1
            className={cn(
              "font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl",
              eyebrow ? "mt-2" : "mt-5",
            )}
          >
            {title}
          </h1>
          <p className="mt-3 max-w-2xl font-body text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
          {meta && <div className="mt-3 font-body text-sm text-muted-foreground">{meta}</div>}
        </div>
      </header>

      <main className={cn("flex-1 pt-8 sm:pt-12", afterMain ? "pb-0" : "pb-10 sm:pb-14")}>
        <div className={cn("container mx-auto px-6", maxWidth)}>{children}</div>
        {afterMain}
      </main>

      <Footer />
    </div>
  );
};

export default PageLayout;
