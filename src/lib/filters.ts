import { Manufacturer, FilterState, SortOption } from "@/types";

export function filterManufacturers(
  manufacturers: Manufacturer[],
  filters: FilterState
): Manufacturer[] {
  return manufacturers.filter((m) => {
    const q = filters.search.toLowerCase();
    const matchesSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.country.toLowerCase().includes(q) ||
      m.city.toLowerCase().includes(q) ||
      m.tags.some((t) => t.includes(q)) ||
      m.description.toLowerCase().includes(q);

    const matchesCountry =
      filters.countries.length === 0 || filters.countries.includes(m.country);

    const matchesSpecialty =
      filters.specialties.length === 0 ||
      filters.specialties.some((s) => m.specialty.includes(s));

    const matchesStyle =
      filters.styles.length === 0 ||
      filters.styles.some((s) => m.styles.includes(s));

    const matchesPrice =
      filters.priceRanges.length === 0 ||
      filters.priceRanges.includes(m.priceRange);

    const matchesRating =
      !filters.minRating || m.rating >= filters.minRating;

    return (
      matchesSearch &&
      matchesCountry &&
      matchesSpecialty &&
      matchesStyle &&
      matchesPrice &&
      matchesRating
    );
  });
}

export function sortManufacturers(
  manufacturers: Manufacturer[],
  sortBy: SortOption
): Manufacturer[] {
  return [...manufacturers].sort((a, b) => {
    switch (sortBy) {
      case "rating":   return b.rating - a.rating;
      case "name":     return a.name.localeCompare(b.name);
      case "founded":  return a.founded - b.founded;
      case "projects": return b.projectsCompleted - a.projectsCompleted;
      default:         return 0;
    }
  });
}
