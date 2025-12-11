import React from "react";

interface PriceDisplayProps {
  amountCents: number;
  currency?: string;
  locale?: string;
  showOriginal?: boolean;
  originalCents?: number;
}

export function PriceDisplay({ amountCents, currency = "USD", locale = "en-US", showOriginal, originalCents }: PriceDisplayProps) {
  const format = (cents: number) =>
    new Intl.NumberFormat(locale, { style: "currency", currency }).format(cents / 100);

  return (
    <div className="inline-flex items-baseline gap-2">
      <span className="text-2xl font-bold text-gray-900">{format(amountCents)}</span>
      {showOriginal && originalCents && (
        <span className="text-sm text-gray-400 line-through">{format(originalCents)}</span>
      )}
    </div>
  );
}
