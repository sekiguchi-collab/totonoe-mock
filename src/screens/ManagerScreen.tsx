import { useState } from 'react'
import { members, SATO_REPORT_TODAY } from '../mockData'
import type { Member } from '../mockData'
import type { StatusKey } from '../tokens'

// プロダクト開発部の一般社員 9名（高橋部長=管理職自身は除外）
const teamMembers = members.filter(
  (m) => m.department === 'プロダクト開発部' && m.role === 'employee'
)

const SATO_ID = 'member-sato'

// ステータスごとの表示設定（支援的なトーン・赤の多用を避ける）
const statusStyle: Record<StatusKey, { dot: string; badge: string; cardBorder: string; label: string }> = {
  green:  { dot: 'bg-emerald-400', badge: 'bg-emerald-50 text-emerald-700',     cardBorder: 'border-gray-100',  label: '順調'        },
  yellow: { dot: 'bg-amber-400',   badge: 'bg-amber-50 text-amber-700',         cardBorder: 'border-amber-100', label: '気にかけたい' },
  red:    { dot: 'bg-rose-300',    badge: 'bg-rose-50 text-rose-600',           cardBorder: 'border-rose-100',  label: '早めにケア'   },
}

// ---- 共通UIパーツ ----

function StatusBadge({ status }: { status: StatusKey }) {
  const { badge, label } = statusStyle[status]
  return (
    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${badge}`}>
      {label}
    </span>
  )
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  const pct = Math.min(100, Math.max(0, value))
  // 60未満はやや控えめな色、60以上はブランド色
  const barColor = pct < 60 ? 'bg-amber-300' : 'bg-brand-400'
  return (
    <div>
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>{label}</span>
        <span className="font-medium text-gray-700">{pct}</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

// ---- アラートメンバーカード（一覧表示用） ----

function AlertMemberCard({ member, onClick }: { member: Member; onClick: () => void }) {
  const isSato = member.id === SATO_ID
  const { cardBorder } = statusStyle[member.status]

  return (
    <button
      onClick={onClick}
      className={`w-full bg-white border ${cardBorder} hover:border-brand-300 rounded-2xl p-4 shadow-sm text-left transition-all hover:shadow-md group`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-medium text-gray-800 text-sm">{member.name}</span>
            <StatusBadge status={member.status} />
          </div>

          {/* 佐藤さんはAIサマリーを表示（mockDataから参照） */}
          {isSato && SATO_REPORT_TODAY.aiSummary && (
            <p className="text-xs text-gray-500 leading-relaxed">
              {SATO_REPORT_TODAY.aiSummary}
            </p>
          )}
          {!isSato && (
            <p className="text-xs text-gray-400">タップして詳細を確認</p>
          )}
        </div>
        <span className="text-gray-300 group-hover:text-brand-400 transition-colors text-sm shrink-0 mt-0.5">›</span>
      </div>
    </button>
  )
}

// ---- メンバー詳細画面 ----

function MemberDetail({ member, onBack }: { member: Member; onBack: () => void }) {
  const isSato = member.id === SATO_ID
  // 佐藤さんの日報は社員画面で提出された同じデータ（mockData.ts から参照）
  const report = isSato ? SATO_REPORT_TODAY : null

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        {/* 戻る */}
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700 transition-colors"
        >
          ← チームに戻る
        </button>

        {/* メンバー基本情報 + スコア */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">{member.name}</h2>
              <p className="text-xs text-gray-400 mt-0.5">{member.department}</p>
            </div>
            <StatusBadge status={member.status} />
          </div>

          <p className="text-xs text-gray-400 mb-3">直近のコンディション（仮指標）</p>
          <div className="space-y-2.5">
            <ScoreBar label="心理的安全性" value={member.score.psychological_safety} />
            <ScoreBar label="活力"         value={member.score.vitality} />
            <ScoreBar label="挑戦意欲"     value={member.score.challenge} />
          </div>
        </div>

        {/* AIサマリー（佐藤さんのみ） */}
        {isSato && SATO_REPORT_TODAY.aiSummary && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-base leading-none">💡</span>
              <span className="text-xs font-semibold text-amber-700">TOTONOEのサマリー</span>
            </div>
            <p className="text-sm text-amber-800 leading-relaxed">
              {SATO_REPORT_TODAY.aiSummary}
            </p>
            <p className="text-xs text-amber-600 mt-2.5">
              ※ サマリーはケアのきっかけ情報です。詳細は日報でご確認ください。
            </p>
          </div>
        )}

        {/* 提出された日報（社員画面と同じ内容） */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500">提出された日報</span>
            {report && <span className="text-xs text-gray-400">{report.date}</span>}
          </div>

          {report ? (
            <>
              <p className="text-sm text-gray-700 leading-relaxed">{report.content}</p>
              <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-50">
                ※ 本人が確認・承認して提出した内容のみ表示されています
              </p>
            </>
          ) : (
            <p className="text-xs text-gray-400">本日の日報はまだ提出されていません</p>
          )}
        </div>

        {/* 非佐藤メンバーの場合の注記 */}
        {!isSato && (
          <p className="text-xs text-gray-400 text-center">
            このメンバーの直近の日報はデモ期間中は表示されません
          </p>
        )}
      </div>
    </div>
  )
}

// ---- メイン：管理職ダッシュボード ----

export default function ManagerScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedMember = selectedId
    ? (teamMembers.find((m) => m.id === selectedId) ?? null)
    : null

  // ドリルダウン中はDetailを表示
  if (selectedMember) {
    return <MemberDetail member={selectedMember} onBack={() => setSelectedId(null)} />
  }

  const greenMembers  = teamMembers.filter((m) => m.status === 'green')
  const yellowMembers = teamMembers.filter((m) => m.status === 'yellow')
  const redMembers    = teamMembers.filter((m) => m.status === 'red')
  const alertMembers  = [...yellowMembers, ...redMembers]

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">

        {/* ヘッダー */}
        <div>
          <p className="text-xs text-gray-400 mb-1">翌朝 09:00 · プロダクト開発部（9名）</p>
          <h1 className="text-lg font-semibold text-gray-800">チームの状態</h1>
        </div>

        {/* ステータスサマリー */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex items-center gap-5 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400 shrink-0" />
              <span className="text-sm text-gray-700">
                <span className="font-bold text-base text-emerald-600">{greenMembers.length}</span>
                <span className="ml-1 text-gray-500">名 順調</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-400 shrink-0" />
              <span className="text-sm text-gray-700">
                <span className="font-bold text-base text-amber-600">{yellowMembers.length}</span>
                <span className="ml-1 text-gray-500">名 気にかけたい</span>
              </span>
            </div>
            {redMembers.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-300 shrink-0" />
                <span className="text-sm text-gray-700">
                  <span className="font-bold text-base text-rose-500">{redMembers.length}</span>
                  <span className="ml-1 text-gray-500">名 早めにケア</span>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 気にかけたいメンバー（yellow + red） */}
        {alertMembers.length > 0 && (
          <section>
            <h2 className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">
              気にかけたい方（{alertMembers.length}名）
            </h2>
            <div className="space-y-3">
              {alertMembers.map((m) => (
                <AlertMemberCard
                  key={m.id}
                  member={m}
                  onClick={() => setSelectedId(m.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* 順調なメンバー（compact） */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">
            順調なメンバー（{greenMembers.length}名）—— 引き続きお任せできます
          </h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex flex-wrap gap-2">
              {greenMembers.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedId(m.id)}
                  className="flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-sm px-3 py-1.5 rounded-full transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  {m.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 管理職自身の日報導線（小さく） */}
        <div className="border-t border-gray-100 pt-4">
          <button className="flex items-center justify-between w-full text-left py-1 group">
            <div>
              <p className="text-sm text-gray-500 group-hover:text-brand-600 transition-colors">
                💬 高橋部長 — 今日の日報を提出する
              </p>
              <p className="text-xs text-gray-300 mt-0.5">
                管理職自身も経営層へ日報を提出します
              </p>
            </div>
            <span className="text-gray-300 group-hover:text-brand-400 transition-colors text-sm">›</span>
          </button>
        </div>

      </div>
    </div>
  )
}
