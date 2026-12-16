import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import App, { queryClient } from "@/App";
import { pageSeo } from "@/config/seo";
import { canonicalUrl } from "@/lib/seo";
import { fetchAddons, fetchPlans, PricingApiError } from "@/lib/api/pricing";

// /pricing now renders plans/add-ons fetched live from the backend API via usePricingData, so
// that client is mocked here instead of relying on static copy baked into the page.
vi.mock("@/lib/api/pricing", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api/pricing")>();
  return { ...actual, fetchPlans: vi.fn(), fetchAddons: vi.fn() };
});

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

beforeEach(() => {
  // Default resolved values for the mocked pricing client so routes that merely render
  // /pricing in passing (without asserting on plan/add-on data) don't hit react-query's
  // "Query data cannot be undefined" warning. Individual tests may override these.
  vi.mocked(fetchPlans).mockResolvedValue([]);
  vi.mocked(fetchAddons).mockResolvedValue([]);
  // The App's QueryClient is a module-level singleton, so cached pricing data from one test's
  // render would otherwise leak into the next (react-query's staleTime keeps it fresh).
  queryClient.clear();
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

  it("/pricing shows the approved prices when the API is unavailable", async () => {
    vi.mocked(fetchPlans).mockRejectedValue(new PricingApiError("not configured", "MISSING_API_BASE_URL"));
    vi.mocked(fetchAddons).mockRejectedValue(new PricingApiError("not configured", "MISSING_API_BASE_URL"));

    renderAt("/pricing");
    await screen.findByText("₹4,999");

    const text = document.body.textContent ?? "";
    for (const value of ["₹1,999", "₹9,999", "₹499", "₹999", "Negotiable"]) expect(text).toContain(value);
    expect(text).not.toMatch(/load pricing plans|not configured/i);
  });

  it("/pricing shows the confirmed details and no placeholders", async () => {
    const plans = [
      { id: "p1", name: "Free", role: "HIRER", price: 0, currency: "INR", durationDays: 15, description: "", features: [], isCustom: false, displayOrder: 1, monthlyPrice: 0, annualPrice: null, monthlyDurationDays: 15, annualDurationDays: null, jobPostLimit: 1, jobPostLimitUnlimited: false, jobPostQuotaPeriod: "ROLLING_30D", jobLiveDays: 15, contactViewLimit: 10, contactViewLimitUnlimited: false, contactViewQuotaPeriod: "PER_JOB" },
      { id: "p2", name: "Starter", role: "HIRER", price: 1999, currency: "INR", durationDays: 30, description: "", features: [], isCustom: false, displayOrder: 2, monthlyPrice: 1999, annualPrice: 19999, monthlyDurationDays: 30, annualDurationDays: 365, jobPostLimit: 5, jobPostLimitUnlimited: false, jobPostQuotaPeriod: "ACTIVE_CONCURRENT", jobLiveDays: 30, contactViewLimit: 100, contactViewLimitUnlimited: false, contactViewQuotaPeriod: "MONTHLY" },
      { id: "p3", name: "Professional", role: "HIRER", price: 4999, currency: "INR", durationDays: 30, description: "", features: [], isCustom: false, displayOrder: 3, monthlyPrice: 4999, annualPrice: 49999, monthlyDurationDays: 30, annualDurationDays: 365, jobPostLimit: 20, jobPostLimitUnlimited: false, jobPostQuotaPeriod: "ACTIVE_CONCURRENT", jobLiveDays: 30, contactViewLimit: null, contactViewLimitUnlimited: true, contactViewQuotaPeriod: "UNLIMITED" },
      { id: "p4", name: "Enterprise", role: "HIRER", price: 9999, currency: "INR", durationDays: 30, description: "", features: [], isCustom: false, displayOrder: 4, monthlyPrice: 9999, annualPrice: 99999, monthlyDurationDays: 30, annualDurationDays: 365, jobPostLimit: 50, jobPostLimitUnlimited: false, jobPostQuotaPeriod: "ACTIVE_CONCURRENT", jobLiveDays: 45, contactViewLimit: null, contactViewLimitUnlimited: true, contactViewQuotaPeriod: "UNLIMITED" },
      { id: "p5", name: "Enterprise Custom", role: "HIRER", price: null, currency: "INR", durationDays: null, description: "", features: [], isCustom: true, displayOrder: 5, monthlyPrice: null, annualPrice: null, monthlyDurationDays: null, annualDurationDays: null, jobPostLimit: null, jobPostLimitUnlimited: true, jobPostQuotaPeriod: "UNLIMITED", jobLiveDays: 45, contactViewLimit: null, contactViewLimitUnlimited: true, contactViewQuotaPeriod: "UNLIMITED" },
    ];
    const addons = [
      { id: "a1", code: "SINGLE_JOB_POST", name: "Single job posting", description: "Live for 30 days. No plan needed.", price: 499, currency: "INR", displayOrder: 1 },
      { id: "a2", code: "FEATURED_PROMOTION", name: "Featured job promotion", description: "Top placement for 7 days.", price: 999, currency: "INR", displayOrder: 2 },
    ];
    vi.mocked(fetchPlans).mockResolvedValue(plans);
    vi.mocked(fetchAddons).mockResolvedValue(addons);

    renderAt("/pricing");
    await screen.findByRole("heading", { level: 1 });
    await screen.findByText("₹1,999");

    // Monthly pricing is shown by default; annual prices only appear once the Annual toggle
    // is selected (covered by the entitlements/toggle behaviour, not this static-copy check).
    const text = document.body.textContent?.replace(/\s+/g, " ") ?? "";
    for (const value of ["₹1,999", "₹4,999", "₹9,999", "₹499", "₹999", "GST"]) {
      expect(text).toContain(value);
    }
    expect(text).not.toMatch(/to be confirmed|being finalised/i);
  });
});
