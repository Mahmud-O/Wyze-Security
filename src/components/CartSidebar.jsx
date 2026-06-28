import React from 'react';
import { Icon } from '@iconify/react';
import { getActivePrice, getBillingSuffix } from '../services/pricingService';

export default function CartSidebar({
  cartSummary,
  onQuantityChange,
  onSave,
  saveMessage,
  onCheckout,
  checkoutMessage
}) {
  const { sections, subtotal, originalTotal, savings } = cartSummary;

  const renderSection = section => {
    if (section.lines.length === 0) return null;

    return (
      <div className="mb-5">
        <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400">{section.reviewTitle}</h3>
        <div className="space-y-3">
          {section.lines.map(({ product, quantity, variant, key }) => {
            const activePrice = getActivePrice(product);
            const billingSuffix = getBillingSuffix(product);
            const isPlan = !!product.billingPeriod;

            return (
              <div key={key} className="flex items-center justify-between gap-2 text-sm">
                {/* Thumbnail + Name */}
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded ${isPlan ? '' : 'bg-white border border-gray-50'} p-0.5`}>
                    {product.image ? (
                      <img src={product.images?.[variant] || product.image} alt={product.name} className="h-full w-full object-contain" />
                    ) : (
                      <Icon icon="mdi:package-variant" className="h-5 w-5 text-gray-300" />
                    )}
                  </div>
                  <h4 className="text-[13px] font-medium leading-tight text-gray-900">
                    {isPlan ? (
                      <><span className="font-bold">Cam</span> <span className="font-bold text-brand">Unlimited</span></>
                    ) : (
                      <>{product.name}{variant ? ` (${variant})` : ''}</>
                    )}
                  </h4>
                </div>

                {/* Quantity stepper - hidden for plans */}
                {!isPlan ? (
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onQuantityChange(product.id, quantity - 1, variant)}
                      className="flex h-5 w-5 items-center justify-center rounded border border-gray-200 bg-white text-gray-500 hover:text-gray-800 disabled:cursor-not-allowed disabled:border-gray-100 disabled:bg-gray-50 disabled:text-gray-300"
                      disabled={quantity === 0}
                    >
                      <Icon icon="mdi:minus" width="11" height="11" />
                    </button>
                    <span className="w-3 text-center text-[12px] font-semibold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => onQuantityChange(product.id, quantity + 1, variant)}
                      className="flex h-5 w-5 items-center justify-center rounded border border-gray-200 bg-white text-gray-500 hover:text-gray-800"
                    >
                      <Icon icon="mdi:plus" width="11" height="11" />
                    </button>
                  </div>
                ) : null}

                {/* Price */}
                <div className="w-16 shrink-0 text-right">
                  {product.discountedPrice !== null && product.discountedPrice !== undefined && product.discountedPrice !== product.price ? (
                    <div className="flex flex-col items-end">
                      <span className="mb-0.5 text-[11px] leading-none text-gray-400 line-through">
                        ${isPlan ? product.price.toFixed(2) : (product.price * quantity).toFixed(2)}{billingSuffix}
                      </span>
                      <span className="text-[13px] font-semibold leading-none text-brand">
                        {product.discountedPrice === 0
                          ? 'FREE'
                          : `$${isPlan ? product.discountedPrice.toFixed(2) : (activePrice * quantity).toFixed(2)}${billingSuffix}`
                        }
                      </span>
                    </div>
                  ) : (
                    <span className="text-[13px] font-semibold text-brand">
                      ${(product.price * quantity).toFixed(2)}{billingSuffix}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-bg-panel p-5 md:p-6 xl:sticky xl:top-6 xl:p-6">
      {/* Header */}
      <div className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">REVIEW</div>

      <div>
        <h2 className="mb-1 text-[20px] font-semibold text-gray-900 md:text-[22px]">Your security system</h2>
        <p className="mb-6 text-[12px] leading-relaxed text-gray-600 md:mb-7 md:text-[13px]">
          Review your personalized protection system designed to keep what matters most safe.
        </p>

        {/* Line items */}
        <div className="border-b border-gray-200 pb-5 mb-5">
          {sections.map(section => (
            <React.Fragment key={section.id}>
              {renderSection(section)}
            </React.Fragment>
          ))}

          {/* Fast Shipping */}
          <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4 text-sm">
            <div className="flex items-center gap-2 font-medium">
              <div className="p-2 bg-white">
                <Icon icon="mdi:truck-fast-outline" width="20" height="20" className="text-teal-500" />
              </div>
              <span className="text-[13px] text-gray-800">Fast Shipping</span>
            </div>
            <div className="flex flex-col items-end text-right">
              <span className="mb-0.5 text-[11px] leading-none text-gray-400 line-through">$5.99</span>
              <span className="text-[13px] font-semibold leading-none text-brand">FREE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Satisfaction badge + pricing */}
      <div>
        <div className="flex items-start gap-4 mb-3">
          <img
            src="/images/Satisfaction Badge-05.svg"
            alt="100% Wyze satisfaction guarantee"
            className="h-18 w-18 shrink-0 object-contain"
          />
          <div className="flex-1 pt-1">
            <h3 className="text-[13px] font-bold text-gray-900">30-day hassle-free returns</h3>
            <p className="mt-1.5 text-[12px] leading-snug text-gray-600">
              If you&apos;re not totally in love with the product, we will refund you 100%.
            </p>
          </div>
        </div>

        {/* Price summary */}
        <div className="flex flex-col items-end mb-2">
          <div className="mb-1.5 rounded-sm bg-brand px-2 py-0.5 text-[10px] font-semibold text-white">
            as low as $19.19/mo
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-md text-gray-400 line-through">${originalTotal.toFixed(2)}</span>
            <span className="text-[28px] font-bold text-brand">${subtotal.toFixed(2)}</span>
          </div>
        </div>

        {savings > 0 && (
          <div className="mb-4 text-center text-[11px] font-semibold text-teal-500">
            Congrats! You&apos;re saving ${(savings + 5.99).toFixed(2)} on your security bundle!
          </div>
        )}

        <button
          type="button"
          onClick={onCheckout}
          className="flex w-full items-center justify-center rounded-lg bg-brand px-4 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Checkout
        </button>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={onSave}
            className="text-[11px] text-gray-500 underline hover:text-gray-800"
          >
            Save my system for later
          </button>
          {(saveMessage || checkoutMessage) && (
            <p className="mt-2 text-[11px] font-medium text-teal-600" role="status">
              {saveMessage || checkoutMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
