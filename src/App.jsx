import React, { useState } from 'react';
import ProductCard from './components/ProductCard';
import Accordion from './components/Accordion';
import CartSidebar from './components/CartSidebar';
import { getCatalogSections } from './services/catalogService';
import {
  countSelectedProducts,
  getProductCardState,
  loadCart,
  setCartQuantity,
  setSelectedVariant
} from './services/cartService';
import { createCheckoutSession, saveSystemDraft } from './services/checkoutService';
import { buildCartSummary } from './services/pricingService';

const catalogSections = getCatalogSections();

function App() {
  const [cartItems, setCartItems] = useState(loadCart);
  const [activeStep, setActiveStep] = useState(1);
  const [saveMessage, setSaveMessage] = useState('');
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const cartSummary = buildCartSummary(cartItems, catalogSections);

  const handleQuantityChange = (id, quantity, variant) => {
    setCartItems(previous => setCartQuantity(previous, id, quantity, variant));
  };

  const handleColorChange = (id, color) => {
    setCartItems(previous => setSelectedVariant(previous, id, color));
  };

  const handleSave = () => {
    setSaveMessage(saveSystemDraft(cartItems));
  };

  const handleCheckout = () => {
    setCheckoutMessage(createCheckoutSession(cartItems));
  };

  const renderProducts = section => (
    <>
      <div className="grid grid-cols-1 justify-items-center gap-3 pb-4 sm:grid-cols-2 lg:grid-cols-[361.5px_361.5px] lg:justify-center lg:gap-3.75">
        {section.products.map((product, index) => {
          const { quantity, selectedColor } = getProductCardState(cartItems, product);
          const shouldCenterLastCard = section.products.length % 2 === 1 && index === section.products.length - 1;

          return (
            <div
              key={product.id}
              className={`w-full ${shouldCenterLastCard ? 'lg:col-span-2' : ''}`}
            >
              <ProductCard
                product={product}
                quantity={quantity}
                selectedColor={selectedColor}
                onQuantityChange={handleQuantityChange}
                onColorChange={handleColorChange}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex justify-center pb-4">
        <button
          type="button"
          onClick={() => setActiveStep(section.nextStep)}
          className="rounded-full border border-brand bg-white px-8 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-indigo-50"
        >
          {section.nextLabel}
        </button>
      </div>
    </>
  );

  const stepProps = step => ({
    isOpen: activeStep === step,
    onToggle: () => setActiveStep(current => current === step ? null : step)
  });

  return (
    <div className="min-h-screen bg-white py-0 font-sans md:py-8 lg:py-12">
      <div className="mx-auto max-w-360 px-0 md:px-6 lg:px-8">

        {/* Mobile header - hidden on lg+ */}
        <div className="px-5 pt-6 md:px-0 md:pt-0 xl:hidden">
          <h1 className="text-[28px] font-semibold leading-tight text-[#0b0d10]">Let&apos;s get started!</h1>
        </div>

        {/* Main two-column layout: builder (left) + review panel (right) on lg */}
        <div className="flex flex-col gap-3.75 xl:grid xl:grid-cols-[768px_399px] xl:items-start xl:justify-center xl:gap-7.25">

          {/* Builder column */}
          <div className="min-w-0">
            {catalogSections.map(section => (
              <Accordion
                key={section.id}
                {...stepProps(section.step)}
                title={section.title}
                step={String(section.step)}
                icon={section.icon}
                rightContent={<span>{countSelectedProducts(cartItems, section.products)} selected</span>}
              >
                {renderProducts(section)}
              </Accordion>
            ))}
          </div>

          {/* Review panel column */}
          <div className="relative">
            <CartSidebar
              cartSummary={cartSummary}
              onQuantityChange={handleQuantityChange}
              onSave={handleSave}
              saveMessage={saveMessage}
              onCheckout={handleCheckout}
              checkoutMessage={checkoutMessage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
