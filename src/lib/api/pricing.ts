/**
 * API client for the backend's public pricing catalog.
 *
 * Talks to the Go backend's `/api/v1/plans` and `/api/v1/addons` endpoints.
 * Both are public (no auth) and only ever return ACTIVE + PUBLIC plans /
 * active add-ons — the backend filters that server-side, so this client
 * never needs to filter by isActive/isPublic itself.
 */

/** Base URL of the backend API, configured via Vercel env settings for prod. */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;

export interface PublicPlan {
  id: string;
  /** e.g. "FREE" | "STARTER" | "PROFESSIONAL" | "ENTERPRISE" | "ENTERPRISE_CUSTOM" */
  planCode?: string;
  name: string;
  /** "HIRER" | "WORKER" */
  role: string;
  /** Legacy, mirrors monthlyPrice — prefer monthlyPrice in new UI code. */
  price: number | null;
  currency?: string;
  /** Legacy, mirrors monthlyDurationDays. */
  durationDays: number | null;
  description: string;
  features: string[];
  /**
   * True for the negotiated "Enterprise Custom / Contact Sales" entry —
   * price/duration fields will be null for it. NEVER render null+isCustom
   * as ₹0.
   */
  isCustom: boolean;
  displayOrder: number;
  monthlyPrice: number | null;
  annualPrice: number | null;
  monthlyDurationDays: number | null;
  annualDurationDays: number | null;
  jobPostLimit: number | null;
  jobPostLimitUnlimited: boolean;
  /** "ROLLING_30D" | "ACTIVE_CONCURRENT" | "UNLIMITED" */
  jobPostQuotaPeriod: string;
  jobLiveDays: number;
  contactViewLimit: number | null;
  contactViewLimitUnlimited: boolean;
  /** "PER_JOB" | "MONTHLY" | "UNLIMITED" */
  contactViewQuotaPeriod: string;
}

export interface PublicAddon {
  id: string;
  code: string;
  name: string;
  description: string;
  /** Rupees. null = negotiated price. */
  price: number | null;
  currency?: string;
  displayOrder: number;
}

interface ApiErrorBody {
  code?: string;
  message?: string;
  details?: unknown;
}

interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: ApiErrorBody;
}

/** Typed error thrown by the pricing API client on failure or non-2xx responses. */
export class PricingApiError extends Error {
  code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = "PricingApiError";
    this.code = code;
  }
}

function requireBaseUrl(): string {
  if (!API_BASE_URL) {
    throw new PricingApiError(
      "VITE_API_BASE_URL is not configured. Set it in .env (local) or Vercel's " +
        "environment variable settings (production) to the backend API's base URL.",
      "MISSING_API_BASE_URL",
    );
  }
  return API_BASE_URL;
}

async function request<T>(path: string): Promise<T> {
  const baseUrl = requireBaseUrl();
  const url = `${baseUrl.replace(/\/$/, "")}${path}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
    });
  } catch (err) {
    throw new PricingApiError(
      err instanceof Error ? `Network error calling ${path}: ${err.message}` : `Network error calling ${path}`,
      "NETWORK_ERROR",
    );
  }

  let body: ApiEnvelope<T> | undefined;
  try {
    body = (await response.json()) as ApiEnvelope<T>;
  } catch {
    // Non-JSON body (e.g. upstream 502 HTML page) — fall through to status check below.
  }

  if (!response.ok || !body || body.success !== true) {
    const errCode = body?.error?.code;
    const errMessage = body?.error?.message ?? body?.message;
    throw new PricingApiError(
      errMessage ?? `Request to ${path} failed with status ${response.status}`,
      errCode,
    );
  }

  if (body.data === undefined) {
    throw new PricingApiError(`Request to ${path} succeeded but returned no data`, "EMPTY_DATA");
  }

  return body.data;
}

/**
 * Fetch public hirer/employer subscription plans.
 * @param role Optional role filter, e.g. "HIRER" (defaults to the backend's own default when omitted).
 */
export async function fetchPlans(role?: string): Promise<PublicPlan[]> {
  const query = role ? `?role=${encodeURIComponent(role)}` : "";
  const data = await request<{ plans: PublicPlan[] }>(`/api/v1/plans${query}`);
  return data.plans;
}

/** Fetch public add-ons (e.g. single job post, featured promotion). */
export async function fetchAddons(): Promise<PublicAddon[]> {
  const data = await request<{ addons: PublicAddon[] }>("/api/v1/addons");
  return data.addons;
}
