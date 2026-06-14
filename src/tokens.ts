// デザイントークン — 3画面共通で使うデザイン定数
// Tailwind クラス文字列として管理。直接 className に使う。

export const tokens = {
  // ブランドカラー（ボタン・アクセント）
  brandBg: 'bg-brand-500',
  brandBgHover: 'hover:bg-brand-600',
  brandText: 'text-brand-600',
  brandBorder: 'border-brand-400',

  // ステータスバッジ
  status: {
    green:  { bg: 'bg-status-green',  text: 'text-status-greenText',  label: '順調' },
    yellow: { bg: 'bg-status-yellow', text: 'text-status-yellowText', label: '気にかけたい' },
    red:    { bg: 'bg-status-red',    text: 'text-status-redText',    label: '早めにケア' },
  },

  // カード
  card: 'bg-white rounded-2xl shadow-sm border border-gray-100 p-5',
  cardSm: 'bg-white rounded-xl shadow-sm border border-gray-100 p-4',

  // ボタン
  btnPrimary: 'inline-flex items-center gap-1.5 rounded-xl bg-brand-500 text-white px-5 py-2.5 text-sm font-medium hover:bg-brand-600 transition-colors',
  btnSecondary: 'inline-flex items-center gap-1.5 rounded-xl border border-gray-300 text-gray-700 px-5 py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors',

  // セクション余白
  sectionGap: 'space-y-6',
  pageInner: 'max-w-4xl mx-auto px-4 py-6',
} as const

export type StatusKey = keyof typeof tokens.status
