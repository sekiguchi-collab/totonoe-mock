import type { Role } from '../types'

type Props = {
  current: Role
  onChange: (role: Role) => void
}

const roles: { key: Role; label: string; sublabel: string }[] = [
  { key: 'employee', label: '社員', sublabel: '日報チャット' },
  { key: 'manager',  label: '管理職', sublabel: 'チーム状態確認' },
  { key: 'executive', label: '経営層', sublabel: '組織コンディション' },
]

export default function RoleSwitcher({ current, onChange }: Props) {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-2 flex items-center gap-3">
        <span className="text-xs text-gray-400 font-medium shrink-0">表示切替</span>
        <div className="flex gap-1.5 flex-wrap">
          {roles.map((r) => (
            <button
              key={r.key}
              onClick={() => onChange(r.key)}
              className={[
                'flex flex-col items-center px-4 py-1.5 rounded-lg text-xs font-medium transition-colors',
                current === r.key
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
              ].join(' ')}
            >
              <span className="font-semibold text-sm leading-tight">{r.label}</span>
              <span className="opacity-80 leading-tight">{r.sublabel}</span>
            </button>
          ))}
        </div>
        <span className="ml-auto text-xs text-gray-300 hidden sm:block">TOTONOE デモ</span>
      </div>
    </div>
  )
}
