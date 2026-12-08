import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { pageSeo } from "@/config/seo";
import { canonicalUrl } from "@/lib/seo";

const pages = [
  { key: "home", h1: /Hire skilled and unskilled/i },
  { key: "pricing", h1: /^Pricing$/ },
  { key: "contact", h1: /^Contact Us$/ },
  { key: "terms", h1: /^Terms & Conditions$/ },
  { key: "privacy", h1: /^Privacy Policy$/ },
  { key: "refund", h1: /^Refund & Cancellation Policy$/ },
  { key: "delivery", h1: /^Shipping \/ Service Delivery Policy$/ },
  { key: "deleteAccount", h1: /^Account Deletion$/ },
] as const;

const renderAt = (path: string) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  Element.prototype.scrollIntoView = vi.fn();
  if (!("IntersectionObserver" in window)) {
    class IO {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    }
    Object.defineProperty(window, "IntersectionObserver", { writable: true, value: IO });
  }
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("routes", () => {
  it.each(pages)("renders $key with a single correct H1 and SEO tags", async ({ key, h1 }) => {
    const seo = pageSeo[key];
    renderAt(seo.path);

    const headings = await screen.findAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent).toMatch(h1);

    await waitFor(() => expect(document.title).toBe(seo.title));
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(seo.description);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(canonicalUrl(seo.path));
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("index, follow");
  });

  it("renders the 404 page with noindex for unknown routes", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    renderAt("/does-not-exist");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("404");
    await waitFor(() =>
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex, follow"),
    );
  });

  it("keeps the homepage sections, including the new About section", () => {
    renderAt("/");
    for (const id of ["about", "how-it-works", "for-restaurants", "for-seekers", "contact"]) {
      expect(document.getElementById(id), `#${id}`).not.toBeNull();
    }
  });

  it("footer links to every required page", async () => {
    renderAt("/terms");
    const footer = await screen.findByRole("contentinfo");
    const hrefs = within(footer)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    for (const seo of Object.values(pageSeo)) {
      expect(hrefs).toContain(seo.path);
    }
  });
});

describe("SEO metadata", () => {
  it("has unique titles and descriptions", () => {
    const all = Object.values(pageSeo);
    expect(new Set(all.map((p) => p.title)).size).toBe(all.length);
    expect(new Set(all.map((p) => p.description)).size).toBe(all.length);
  });

  it("sitemap.xml lists every page", () => {
    const sitemap = readFileSync(resolve(__dirname, "../../public/sitemap.xml"), "utf-8");
    for (const seo of Object.values(pageSeo)) {
      expect(sitemap).toContain(`<loc>${canonicalUrl(seo.path)}</loc>`);
    }
  });
});

describe("business facts from the client details form", () => {
  it.each([
    ["/pricing", ["₹1,999", "₹19,999", "₹4,999", "₹49,999", "₹9,999", "₹99,999", "₹499", "₹999", "GST"]],
    ["/contact", ["Indian Hospitality Workforce Private Limited", "33AAJCI1817K1ZK", "+91 8667361472", "support@indianmaster.com", "grievance@indianmaster.com"]],
    ["/terms", ["Dharmapuri, Tamil Nadu", "S. Kumaravel"]],
    ["/refund-policy", ["7 calendar days", "5–7 business days", "until the end of the current subscription period"]],
    ["/delivery-policy", ["immediately", "24 hours", "There is no physical delivery"]],
    ["/privacy-policy", ["8 years", "180 days", "48 hours", "does not request access to your contacts"]],
    ["/delete-account", ["directly inside the IndianMaster app", "7 calendar days", "8 years", "180 days"]],
  ])("%s shows the confirmed details and no placeholders", async (path, expected) => {
    renderAt(path);
    await screen.findByRole("heading", { level: 1 });
    const text = document.body.textContent?.replace(/\s+/g, " ") ?? "";
    for (const value of expected) expect(text).toContain(value);
    expect(text).not.toMatch(/to be confirmed|being finalised/i);
  });
});
