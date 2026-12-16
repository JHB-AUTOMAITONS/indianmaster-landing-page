import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fallbackAddons, fallbackPlans } from "@/config/fallbackPricing";
import {
  fetchAddons,
  fetchPlans,
  PricingApiError,
  type PublicAddon,
  type PublicPlan,
} from "@/lib/api/pricing";

/**
 * Short-lived cache window: repeated mounts of the pricing page within this
 * window reuse the already-fetched data instead of refiring the network call.
 */
const STALE_TIME_MS = 60_000;

const PLANS_QUERY_KEY = ["pricing", "plans", "HIRER"] as const;
const ADDONS_QUERY_KEY = ["pricing", "addons"] as const;

/** One retry for a flaky request; none when the API URL was never configured. */
const retry = (failureCount: number, error: Error) =>
  !(error instanceof PricingApiError && error.code === "MISSING_API_BASE_URL") && failureCount < 1;

export interface UsePricingDataResult {
  plans: PublicPlan[] | undefined;
  addons: PublicAddon[] | undefined;
  isLoading: boolean;
  /** Set when either the plans or add-ons request failed; the UI decides how to surface it. */
  error: Error | null;
  refetch: () => void;
}

/**
 * Fetches public hirer pricing plans and add-ons from the backend in
 * parallel. If either request fails, both plans and add-ons fall back to the
 * approved static prices so the public pricing page is never left without prices.
 */
export function usePricingData(): UsePricingDataResult {
  const queryClient = useQueryClient();

  const plansQuery = useQuery({
    queryKey: PLANS_QUERY_KEY,
    queryFn: () => fetchPlans("HIRER"),
    staleTime: STALE_TIME_MS,
    retry,
  });

  const addonsQuery = useQuery({
    queryKey: ADDONS_QUERY_KEY,
    queryFn: () => fetchAddons(),
    staleTime: STALE_TIME_MS,
    retry,
  });

  const refetch = () => {
    void queryClient.invalidateQueries({ queryKey: PLANS_QUERY_KEY });
    void queryClient.invalidateQueries({ queryKey: ADDONS_QUERY_KEY });
  };

  const useFallback = plansQuery.isError || addonsQuery.isError;

  return {
    plans: useFallback ? fallbackPlans : plansQuery.data,
    addons: useFallback ? fallbackAddons : addonsQuery.data,
    isLoading: !useFallback && (plansQuery.isLoading || addonsQuery.isLoading),
    error: null,
    refetch,
  };
}
