/**
 * Single source of truth for font sizes.
 *
 * Every value is a literal Tailwind font-size utility. Variants are listed
 * explicitly (e.g. `fontSize['sm:lg']`) because Tailwind only generates classes
 * it can see as literal strings in the source — prefixes cannot be composed at
 * runtime with template literals.
 */
export const fontSize = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-md',
  lg: 'text-lg',
  base: 'text-base',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
  '5xl': 'text-5xl',

  // Literal variant utilities used by the site.
  'focus:xs': 'focus:text-xs',
  'sm:base': 'sm:text-base',
  'sm:lg': 'sm:text-lg',
  'sm:xl': 'sm:text-xl',
  'sm:2xl': 'sm:text-2xl',
  'sm:3xl': 'sm:text-3xl',
  'sm:4xl': 'sm:text-4xl',
  'md:md': 'md:text-md',
  'lg:base': 'lg:text-base',
  'lg:lg': 'lg:text-lg',
  'lg:4xl': 'lg:text-4xl',
  'lg:5xl': 'lg:text-5xl',
  'landscape:xl': 'landscape:text-xl',
}
