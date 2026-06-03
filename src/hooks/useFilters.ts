"use client";

import { useCallback, useMemo } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { FilterState, FurnitureSpecialty, FurnitureStyle, PriceRange, SortOption } from "@/types";

export function useFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters: FilterState = useMemo(
    () => ({
      search:      searchParams.get("q") ?? "",
      countries:   searchParams.getAll("country"),
      specialties: searchParams.getAll("specialty") as FurnitureSpecialty[],
      styles:      searchParams.getAll("style") as FurnitureStyle[],
      priceRanges: searchParams.getAll("price") as PriceRange[],
      minRating:   Number(searchParams.get("minRating") ?? 0),
    }),
    [searchParams]
  );

  const sortBy: SortOption = (searchParams.get("sort") as SortOption) ?? "rating";

  const updateParams = useCallback(
    (updates: Record<string, string | string[] | null>) => {
      const params = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(updates)) {
        params.delete(key);
        if (value === null) continue;
        if (Array.isArray(value)) {
          value.forEach((v) => params.append(key, v));
        } else if (value) {
          params.set(key, value);
        }
      }

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const setSearch = useCallback((q: string) => updateParams({ q: q || null }), [updateParams]);
  const setSortBy = useCallback((sort: SortOption) => updateParams({ sort }), [updateParams]);

  const toggleFilter = useCallback(
    (key: "country" | "specialty" | "style" | "price", value: string) => {
      const paramKey = key;
      const current = searchParams.getAll(paramKey);
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      updateParams({ [paramKey]: next.length ? next : null });
    },
    [searchParams, updateParams]
  );

  const clearAll = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [router, pathname]);

  const activeCount = useMemo(
    () =>
      filters.countries.length +
      filters.specialties.length +
      filters.styles.length +
      filters.priceRanges.length +
      (filters.search ? 1 : 0),
    [filters]
  );

  return { filters, sortBy, setSearch, setSortBy, toggleFilter, clearAll, activeCount };
}
