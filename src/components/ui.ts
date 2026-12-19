// Shared Tailwind class strings for the generator and checker forms.

export const label = 'text-sm font-semibold text-slate-900 dark:text-slate-100'
export const hint = 'text-sm text-slate-500 dark:text-slate-400'

const btn =
  'inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors active:translate-y-px'

export const btnPrimary = `${btn} border-navy-800 bg-navy-800 text-white hover:border-navy-900 hover:bg-navy-900 dark:border-navy-600 dark:bg-navy-600 dark:hover:border-navy-500 dark:hover:bg-navy-500`

export const btnSecondary = `${btn} border-slate-300 bg-white text-slate-900 hover:border-navy-800 hover:text-navy-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-navy-300 dark:hover:text-navy-300`

export const btnBlock = 'w-full py-3 text-base'

const iconBtn =
  'grid size-10 flex-none place-items-center rounded-lg border transition-colors'

export const iconBtnDefault = `${iconBtn} border-slate-300 bg-white text-slate-600 hover:border-navy-800 hover:text-navy-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-navy-300 dark:hover:text-navy-300`

export const iconBtnPrimary = `${iconBtn} border-navy-800 bg-navy-800 text-white hover:border-navy-900 hover:bg-navy-900 dark:border-navy-600 dark:bg-navy-600 dark:hover:border-navy-500 dark:hover:bg-navy-500`

// Input surface shared by the text input and the password output boxes.
export const inputSurface =
  'rounded-lg border border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950'

export const inputFocus =
  'focus:border-navy-800 focus:ring-2 focus:ring-navy-200 focus:outline-none dark:focus:border-navy-300 dark:focus:ring-navy-700'

export const outputBox = `flex items-center gap-2 p-1.5 ${inputSurface} focus-within:border-navy-800 focus-within:ring-2 focus-within:ring-navy-200 dark:focus-within:border-navy-300 dark:focus-within:ring-navy-700`

export const outputInput =
  'min-w-0 flex-1 border-0 bg-transparent px-2 py-1 font-mono text-base font-medium tracking-wide text-slate-900 outline-none placeholder:font-sans placeholder:text-sm placeholder:tracking-normal placeholder:text-slate-500 sm:text-lg dark:text-slate-100 dark:placeholder:text-slate-400'
