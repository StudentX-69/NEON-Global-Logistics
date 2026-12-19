import React from 'react';

const VARIANT_CLASSES = {
  white: 'bg-white text-slate-900',
  tinted: 'bg-orange-50/65 text-slate-900 border-y border-orange-100',
  orange: 'bg-gradient-to-br from-orange-500 via-orange-500 to-orange-600 text-white',
};

/**
 * Consistent section shell providing anchor id, alternating background, and max-width container.
 */
export default function SectionWrapper({
  id,
  variant = 'white',
  className = '',
  containerClassName = '',
  children,
}) {
  const variantStyles = VARIANT_CLASSES[variant] || VARIANT_CLASSES.white;

  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 lg:py-24 ${variantStyles} ${className}`}>
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
