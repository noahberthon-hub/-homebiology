"use client";

import { useState, useMemo } from "react";
import { manufacturers } from "@/data/manufacturers";
import { filterManufacturers, sortManufacturers } from "@/lib/filters";
import { useFilters } from "@/hooks/useFilters";
import { useSearch } from "@/hooks/useSearch";
import FilterSidebar from "@/components/catalog/FilterSidebar";
import SearchBar from "@/components/catalog/SearchBar";
import ActiveFilters from "@/components/catalog/ActiveFilters";
import ManufacturerGrid from "@/components/catalog/ManufacturerGrid";
import { cn } from "@/lib/utils";

export default function CatalogClient() {
  const { filters, sortBy, setSearch, setSortBy, toggleFilter, clearAll, activeCount } = useFilters();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { value: searchValue, handleChange: handleSearchChange } = useSearch(setSearch);

  const filtered = useMemo(
    () => sortManufacturers(filterManufacturers(manufacturers, filters), sortBy),
    [filters, sortBy]
  );

  return (
    <div className="container-main py-8 md:py-12">
      {/* Search + mobile filter toggle */}
      <div className="flex gap-3 mb-6">
        <SearchBar
          value={searchValue}
          onChange={handleSearchChange}
          className="flex-1"
        />
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={cn(
            "md:hidden flex items-center gap-2 border px-4 py-3 font-sans text-xs tracking-widest uppercase transition-colors",
            activeCount > 0
              ? "border-charcoal text-charcoal bg-charcoal/5"
              : "border-sand-200 text-sand-600"
          )}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
          </svg>
          Filtres {activeCount > 0 && `(${activeCount})`}
        </button>
      </div>

      <ActiveFilters
        filters={filters}
        sortBy={sortBy}
        total={filtered.length}
        onRemoveCountry={(v) => toggleFilter("country", v)}
        onRemoveSpecialty={(v) => toggleFilter("specialty", v)}
        onRemoveStyle={(v) => toggleFilter("style", v)}
        onRemovePrice={(v) => toggleFilter("price", v)}
        onSortChange={setSortBy}
      />

      <div className="flex gap-8 mt-6">
        {/* Sidebar — desktop */}
        <aside className="hidden md:block w-56 flex-shrink-0">
          <FilterSidebar
            filters={filters}
            onToggle={toggleFilter}
            onClear={clearAll}
            activeCount={activeCount}
          />
        </aside>

        {/* Mobile sidebar drawer */}
        {sidebarOpen && (
          <>
            <div className="fixed inset-0 z-40 bg-charcoal/40 md:hidden" onClick={() => setSidebarOpen(false)} />
            <div className="fixed left-0 top-0 bottom-0 z-50 w-72 bg-cream p-6 overflow-y-auto md:hidden">
              <div className="flex items-center justify-between mb-6">
                <span className="font-sans text-xs tracking-widest uppercase">Filtres</span>
                <button onClick={() => setSidebarOpen(false)} className="text-sand-400 hover:text-charcoal">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <FilterSidebar
                filters={filters}
                onToggle={toggleFilter}
                onClear={clearAll}
                activeCount={activeCount}
              />
            </div>
          </>
        )}

        {/* Grid */}
        <div className="flex-1 min-w-0">
          <ManufacturerGrid manufacturers={filtered} />
        </div>
      </div>
    </div>
  );
}
