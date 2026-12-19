import React from 'react';

/**
 * Consistent section heading block with eyebrow badge, H2 title, and subtitle.
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className = '',
}) {
  const isCentered = align === 'center';
  const isOrangeTheme = theme === 'orange';

  return (
    <div
      className={`${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'} mb-12 sm:mb-14 ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
            isOrangeTheme
              ? 'bg-white/20 text-white ring-1 ring-white/30'
              : 'bg-orange-100 text-orange-700 ring-1 ring-orange-200'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${isOrangeTheme ? 'bg-white' : 'bg-orange-500'}`}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${
          isOrangeTheme ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isOrangeTheme ? 'text-orange-50' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
