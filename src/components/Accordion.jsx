import React, { useState } from 'react';
import { Icon } from '@iconify/react';

export default function Accordion({ title, step, icon, defaultOpen = false, isOpen: controlledIsOpen, onToggle, rightContent, children }) {
  const [isOpen, setIsOpen] = useState(() => (
    defaultOpen === 'md'
      ? typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches
      : defaultOpen
  ));
  const isControlled = typeof controlledIsOpen === 'boolean';
  const open = isControlled ? controlledIsOpen : isOpen;

  const toggle = () => {
    if (isControlled) {
      onToggle?.(!open);
      return;
    }
    setIsOpen(current => !current);
  };

  return (
    <div className={`mb-3 md:mb-4 w-full flex flex-col gap-1.25 pt-3.75 relative transition-colors ${open ? 'bg-[#edf4ff] rounded-[10px]' : 'bg-transparent'}`}>
      <div className="flex items-center justify-center px-3.75 relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-medium justify-center leading-0 min-w-px text-[#484848] text-[10px] md:text-sx tracking-[1.6px] uppercase px-4">
          <p className="leading-none text-center md:text-left">Step {step} of 4</p>
        </div>
      </div>
      <div className={`flex flex-col items-center justify-center relative w-full px-3.75 py-5 transition-colors ${open ? 'border-[#1f1f1f] border-t-[0.5px] border-solid gap-3.75' : 'border-[#1f1f1f] border-t-[0.5px] border-b-[0.5px] border-solid'}`}>
        <button 
          onClick={toggle}
          className="w-full flex items-center justify-between group outline-none"
        >
          <div className="flex flex-[1_0_0] gap-2 items-center min-w-px relative">
          <Icon icon={icon} width="24" height="24" className="text-gray-900 shrink-0 md:w-7.5 md:h-7.5" />
            <h2 className="flex-[1_0_0] leading-none min-w-px text-[#0b0d10] text-lg md:text-2xl lg:text-3xl font-semibold text-left">
              {title}
            </h2>
          </div>
          <div className="flex gap-1 items-center shrink-0">
            {rightContent && (
              <div className="font-medium leading-4 text-brand text-sm text-center whitespace-nowrap">
                {rightContent}
              </div>
            )}
            <Icon 
              icon={open ? "mdi:chevron-up" : "mdi:chevron-down"} 
              width="24" 
              height="24" 
              className="text-brand transition-transform duration-200" 
            />
          </div>
        </button>
        
        {open && (
          <div className="w-full relative z-1">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
