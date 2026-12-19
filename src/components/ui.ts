// Shared Tailwind class strings for the generator and checker forms.

export const label = 'text-sm font-semibold text-slate-900 dark:text-slate-100'
export const hint = 'text-sm text-slate-500 dark:text-slate-400'

const btn =
  'inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors active:translate-y-px'

export const btnPrimary = `${btn} border-indigo-600 bg-indigo-600 text-white hover:border-indigo-700 hover:bg-indigo-700`

export const btnSecondary = `${btn} border-slate-300 bg-white text-slate-900 hover:border-indigo-600 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-400`

export const btnBlock = 'w-full py-3 text-base'

const iconBtn =
  'grid size-10 flex-none place-items-center rounded-lg border transition-colors'

export const iconBtnDefault = `${iconBtn} border-slate-300 bg-white text-slate-600 hover:border-indigo-600 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-400 dark:hover:text-indigo-400`

export const iconBtnPrimary = `${iconBtn} border-indigo-600 bg-indigo-600 text-white hover:border-indigo-700 hover:bg-indigo-700`

// Input surface shared by the text input and the password output boxes.
export const inputSurface =
  'rounded-lg border border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950'

export const inputFocus =
  'focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 focus:outline-none dark:focus:border-indigo-400 dark:focus:ring-indigo-900'

export const outputBox = `flex items-center gap-2 p-1.5 ${inputSurface} focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-200 dark:focus-within:border-indigo-400 dark:focus-within:ring-indigo-900`

export const outputInput =
  'min-w-0 flex-1 border-0 bg-transparent px-2 py-1 font-mono text-base font-medium tracking-wide text-slate-900 outline-none placeholder:font-sans placeholder:text-sm placeholder:tracking-normal placeholder:text-slate-500 sm:text-lg dark:text-slate-100 dark:placeholder:text-slate-400'
