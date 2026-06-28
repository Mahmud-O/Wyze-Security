import React from 'react';
import { Icon } from '@iconify/react';

export default function ProductCard({ product, quantity, onQuantityChange, onColorChange, selectedColor }) {
  const handleDecrement = () => {
    if (quantity > 0) onQuantityChange(product.id, quantity - 1, selectedColor);
  };

  const handleIncrement = () => {
    onQuantityChange(product.id, quantity + 1, selectedColor);
  };

  const isSelected = quantity > 0;
  const currentImage = product.images?.[selectedColor] || product.image;
  const billingSuffix = product.billingPeriod ? `/${product.billingPeriod}` : '';

  return (
    <div
      className={`relative mx-auto flex min-h-39.75 w-full max-w-[361.5px] gap-3.75 rounded-lg border p-2.75 transition-all ${
        isSelected ? 'border-brand bg-bg-selected' : 'border-gray-200 bg-white'
      }`}
    >
      <div className="flex w-25.25 shrink-0 items-center justify-center self-stretch">
        {product.discountBadge && (
          <div className="absolute left-2.75 top-2.75 z-10">
            <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
              {product.discountBadge}
            </span>
          </div>
        )}
        {currentImage ? (
          <img src={currentImage} alt={product.name} className="h-full max-w-full object-contain" />
        ) : (
          <Icon icon="mdi:shield-home-outline" className="h-16 w-16 text-brand" />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div>
          <h3 className="text-[16px] font-semibold leading-none text-[#1f1f1f]">{product.name}</h3>
          {product.description && (
            <p className="mt-2 text-xs leading-[1.3] tracking-[0.6px] text-[rgba(31,31,31,0.75)]">
              {product.description}{' '}
              <a href="#" className="font-medium text-brand hover:underline">
                Learn More
              </a>
            </p>
          )}
        </div>

        {product.colors?.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {product.colors.map(color => (
              <button
                key={color}
                type="button"
                onClick={() => onColorChange(product.id, color)}
                className={`flex h-6.5 min-w-15.75 shrink-0 items-center justify-center gap-1 rounded-xs border-[0.5px] px-1.25 transition-colors ${
                  selectedColor === color
                    ? 'border-[#0aa288] bg-[rgba(29,240,187,0.04)]'
                    : 'border-[#ccc] bg-white hover:border-gray-400'
                }`}
              >
                {product.images?.[color] && (
                  <span className="relative h-5.5 w-5.5 shrink-0 overflow-hidden rounded-md">
                    <img src={product.images[color]} alt="" className="absolute inset-0 h-full w-full object-contain" />
                  </span>
                )}
                <span className="whitespace-nowrap text-[10px] font-medium leading-none tracking-[0.6px] text-[#1f1f1f]">
                  {color}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-2.5 flex items-center justify-between gap-2.5">
          <div className="flex h-8.75 w-20 shrink-0 items-center justify-center gap-2.5 py-1">
            <button
              type="button"
              onClick={handleDecrement}
              className="flex h-5 w-5 items-center justify-center rounded border-2 border-[#e6ebf0] bg-white text-gray-500 transition-colors hover:text-gray-800 disabled:cursor-not-allowed disabled:border-gray-100 disabled:bg-gray-50 disabled:text-gray-300"
              disabled={quantity === 0}
              aria-label={`Decrease ${product.name}`}
            >
              <Icon icon="mdi:minus" width="12" height="12" />
            </button>
            <span className="w-3 text-center text-[16px] font-medium leading-5 text-[#0b0d10]">{quantity}</span>
            <button
              type="button"
              onClick={handleIncrement}
              className="flex h-5 w-5 items-center justify-center rounded bg-[#f0f4f7] text-gray-500 transition-colors hover:text-gray-800"
              aria-label={`Increase ${product.name}`}
            >
              <Icon icon="mdi:plus" width="12" height="12" />
            </button>
          </div>

          <div className="text-right">
            {product.discountedPrice !== null && product.discountedPrice !== undefined ? (
              <div className="flex flex-col items-end">
                <span className="mb-0.75 text-[16px] font-normal leading-none tracking-[0.6px] text-[#d8392b] line-through">
                  ${product.price.toFixed(2)}{billingSuffix}
                </span>
                <span className="text-[16px] font-normal leading-none tracking-[0.6px] text-[#575757]">
                  {product.discountedPrice === 0 ? 'FREE' : `$${product.discountedPrice.toFixed(2)}${billingSuffix}`}
                </span>
              </div>
            ) : (
              <span className="text-[16px] font-normal leading-none tracking-[0.6px] text-[#575757]">
                ${product.price.toFixed(2)}{billingSuffix}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
