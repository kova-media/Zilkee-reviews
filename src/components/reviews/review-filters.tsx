"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { products } from "@/lib/products";
import { reviewFiltersCopy } from "@content/reviews";
import { interpolate } from "@/lib/interpolate";
import {
  DEFAULT_REVIEW_FILTERS,
  type Rating,
  type ReviewFiltersState,
  type ReviewSort,
  type ReviewToggleKey,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const SORT_ORDER: ReviewSort[] = ["newest", "oldest", "highest", "lowest"];
const RATING_BANDS: Rating[] = [5, 4, 3, 2, 1];

interface ReviewFiltersProps {
  filters: ReviewFiltersState;
  onChange: (next: Partial<ReviewFiltersState>) => void;
  onReset: () => void;
  resultCount: number;
  totalCount: number;
  /** Disables the verified toggle when order matching is switched off. */
  verificationAvailable: boolean;
  className?: string;
}

export function ReviewFiltersBar({
  filters,
  onChange,
  onReset,
  resultCount,
  totalCount,
  verificationAvailable,
  className,
}: ReviewFiltersProps) {
  const isFiltered =
    JSON.stringify(filters) !== JSON.stringify(DEFAULT_REVIEW_FILTERS);

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
          />
          <label htmlFor="review-search" className="sr-only">
            {reviewFiltersCopy.searchLabel}
          </label>
          <Input
            id="review-search"
            type="search"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
            placeholder={reviewFiltersCopy.searchPlaceholder}
            className="pl-11"
          />
        </div>

        <div className="flex gap-3">
          <div className="flex-1 lg:flex-none">
            <label htmlFor="review-product" className="sr-only">
              {reviewFiltersCopy.productLabel}
            </label>
            <Select
              value={filters.productId}
              onValueChange={(value) => onChange({ productId: value })}
            >
              <SelectTrigger id="review-product" className="w-full lg:w-56">
                <SelectValue placeholder={reviewFiltersCopy.allProducts} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {reviewFiltersCopy.allProducts}
                </SelectItem>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.shortName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 lg:flex-none">
            <label htmlFor="review-sort" className="sr-only">
              {reviewFiltersCopy.sortLabel}
            </label>
            <Select
              value={filters.sort}
              onValueChange={(value) => onChange({ sort: value as ReviewSort })}
            >
              <SelectTrigger id="review-sort" className="w-full lg:w-48">
                <SlidersHorizontal
                  aria-hidden="true"
                  className="size-4 text-muted"
                />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORT_ORDER.map((value) => (
                  <SelectItem key={value} value={value}>
                    {reviewFiltersCopy.sortOptions[value]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Rating and attribute filters. A horizontal rail on small screens
          so the controls stay reachable without a modal. */}
      <div className="fade-x no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:overflow-visible sm:px-0">
        <div
          role="group"
          aria-label={reviewFiltersCopy.groupLabel}
          className="flex w-max items-center gap-2 sm:w-auto sm:flex-wrap"
        >
          <FilterChip
            active={filters.rating === "all"}
            onClick={() => onChange({ rating: "all" })}
          >
            {reviewFiltersCopy.allRatings}
          </FilterChip>
          {RATING_BANDS.map((rating) => (
            <FilterChip
              key={rating}
              active={filters.rating === rating}
              onClick={() => onChange({ rating })}
            >
              {interpolate(reviewFiltersCopy.ratingChip, { rating })}
            </FilterChip>
          ))}

          <span aria-hidden="true" className="mx-1 h-6 w-px bg-line" />

          {reviewFiltersCopy.toggles.map((toggle) => {
            const key = toggle.key as ReviewToggleKey;
            const disabled = key === "verifiedOnly" && !verificationAvailable;
            return (
              <FilterChip
                key={key}
                active={filters[key]}
                disabled={disabled}
                title={
                  disabled ? reviewFiltersCopy.verifiedDisabledTitle : undefined
                }
                onClick={() => onChange({ [key]: !filters[key] })}
              >
                {toggle.label}
              </FilterChip>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <p aria-live="polite" className="text-sm text-muted">
          {reviewFiltersCopy.resultCount.before}
          <span className="font-semibold text-ink">{resultCount}</span>
          {interpolate(reviewFiltersCopy.resultCount.after, {
            total: totalCount,
          })}
        </p>
        {isFiltered ? (
          <Button variant="ghost" size="sm" onClick={onReset}>
            <X aria-hidden="true" />
            {reviewFiltersCopy.clearFilters}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  disabled,
  onClick,
  title,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-pressed={active}
      className={cn(
        "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "border-ink bg-ink text-white"
          : "border-line bg-canvas text-body hover:border-line-strong hover:text-ink",
        disabled && "cursor-not-allowed opacity-45 hover:border-line",
      )}
    >
      {children}
    </button>
  );
}
