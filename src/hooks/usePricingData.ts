import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAddons, fetchPlans, type PublicAddon, type PublicPlan } from "@/lib/api/pricing";

/**
 * Short-lived cache window: repeated mounts of the pricing page within this
 * window reuse the already-fetched data instead of refiring the network call.
 */
const STALE_TIME_MS = 60_000;

const PLANS_QUERY_KEY = ["pricing", "plans", "HIRER"] as const;
const ADDONS_QUERY_KEY = ["pricing", "addons"] as const;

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
 * parallel. Does NOT fall back to static data on error — callers must
 * handle `error` themselves (e.g. show a retry state).
 */
export function usePricingData(): UsePricingDataResult {
  const queryClient = useQueryClient();

  const plansQuery = useQuery({
    queryKey: PLANS_QUERY_KEY,
    queryFn: () => fetchPlans("HIRER"),
    staleTime: STALE_TIME_MS,
  });

  const addonsQuery = useQuery({
    queryKey: ADDONS_QUERY_KEY,
    queryFn: () => fetchAddons(),
    staleTime: STALE_TIME_MS,
  });

  const refetch = () => {
    void queryClient.invalidateQueries({ queryKey: PLANS_QUERY_KEY });
    void queryClient.invalidateQueries({ queryKey: ADDONS_QUERY_KEY });
  };

  return {
    plans: plansQuery.data,
    addons: addonsQuery.data,
    isLoading: plansQuery.isLoading || addonsQuery.isLoading,
    error: (plansQuery.error as Error | null) ?? (addonsQuery.error as Error | null) ?? null,
    refetch,
  };
}
