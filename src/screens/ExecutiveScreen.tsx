import { departments, members } from '../mockData'
import type { Department } from '../mockData'

// ---- ユーティリティ ----

function condAvg(dept: Department): number {
  return Math.round(
    (dept.score.psychological_safety + dept.score.vitality + dept.score.challenge) / 3
  )
}

// コンディションスコアの色（赤は使わない）
function condCellCls(score: number): string {
  if (score >= 65) return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
  if (score >= 50) return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
  return 'bg-orange-100 text-orange-800 ring-1 ring-orange-300'
}

// 業績スコアの色（コンディションと区別するためインディゴ系）
function perfCellCls(score: number): string {
  if (score >= 75) return 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
  return 'bg-indigo-50/50 text-indigo-600 ring-1 ring-indigo-200'
}

const DIVERGENCE_THRESHOLD = 30 // 乖離アラートを出す閾値

// ---- UIパーツ ----

function ScoreCell({ value, cls }: { value: number; cls: string }) {
  return (
    <div className={`flex items-center justify-center rounded-lg py-2 px-1 ${cls} text-sm font-bold w-11 shrink-0`}>
      {value}
    </div>
  )
}

// 乖離詳細の比較バー（業績 vs コンディション）
function CompareBar({
  label,
  value,
  barColor,
  textColor,
}: {
  label: string
  value: number
  barColor: string
  textColor: string
}) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className={textColor}>{label}</span>
        <span className={`font-bold ${textColor}`}>{value}</span>
      </div>
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${barColor} transition-all`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

// ---- メイン画面 ----

export default function ExecutiveScreen() {
  // 乖離が大きい部署（業績 - コンディション平均 >= THRESHOLD）
  const alertDepts = departments.filter(
    (d) => d.performanceScore - condAvg(d) >= DIVERGENCE_THRESHOLD
  )

  // 営業第一部（乖離詳細セクション用）
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const salesDept = departments.find((d) => d.id === 'dept-sales')!

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">

        {/* ヘッダー */}
        <div>
          <p className="text-xs text-gray-400 mb-1">全社 · 組織コンディション俯瞰</p>
          <h1 className="text-lg font-semibold text-gray-800">組織の状態</h1>
          <p className="text-xs text-gray-400 mt-1">
            ※ スコアはアンケート・日報傾向から算出した仮指標です（正式定義は別途）
          </p>
        </div>

        {/* コンディション乖離アラート */}
        {alertDepts.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-xl shrink-0 mt-0.5">⚠️</span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-amber-800 mb-1.5">
                  コンディション乖離アラート
                </p>
                <p className="text-sm text-amber-700 leading-relaxed">
                  営業第一部は業績スコアが上昇する一方、組織コンディションが著しく低下し乖離が広がっています。
                </p>
                <p className="text-xs text-amber-500 mt-2.5">
                  TOTONOEは状況を提示します。対応方針は経営としてのご判断にゆだねられます。
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 部署別コンディション ヒートマップ */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">
            部署別コンディション
          </h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            {/* ヘッダー行 */}
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-b border-gray-100">
              <span className="flex-1 text-xs text-gray-400">部署</span>
              <span className="w-11 text-center text-xs text-gray-400 shrink-0">安全性</span>
              <span className="w-11 text-center text-xs text-gray-400 shrink-0">活力</span>
              <span className="w-11 text-center text-xs text-gray-400 shrink-0">挑戦</span>
              <span className="w-11 text-center text-xs text-indigo-400 shrink-0">業績</span>
            </div>

            {/* データ行 */}
            {departments.map((dept, i) => {
              const gap = dept.performanceScore - condAvg(dept)
              const hasAlert = gap >= DIVERGENCE_THRESHOLD
              return (
                <div
                  key={dept.id}
                  className={[
                    'flex items-center gap-2 px-4 py-3',
                    i < departments.length - 1 ? 'border-b border-gray-50' : '',
                    hasAlert ? 'bg-amber-50/50' : '',
                  ].join(' ')}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 leading-tight truncate">
                      {dept.name}
                    </p>
                    {hasAlert ? (
                      <p className="text-xs text-amber-600 mt-0.5 font-medium">
                        乖離 +{gap} ⚠️
                      </p>
                    ) : (
                      <p className="text-xs text-gray-400 mt-0.5">
                        乖離 {gap >= 0 ? '+' : ''}{gap}
                      </p>
                    )}
                  </div>
                  <ScoreCell value={dept.score.psychological_safety} cls={condCellCls(dept.score.psychological_safety)} />
                  <ScoreCell value={dept.score.vitality}             cls={condCellCls(dept.score.vitality)} />
                  <ScoreCell value={dept.score.challenge}            cls={condCellCls(dept.score.challenge)} />
                  <ScoreCell value={dept.performanceScore}           cls={perfCellCls(dept.performanceScore)} />
                </div>
              )
            })}

            {/* 凡例 */}
            <div className="flex items-center gap-4 flex-wrap px-4 py-2.5 bg-gray-50 border-t border-gray-100">
              <span className="text-xs text-gray-400">コンディション：</span>
              <LegendDot color="bg-emerald-200" label="高い" textColor="text-emerald-700" />
              <LegendDot color="bg-amber-200"   label="注視" textColor="text-amber-700" />
              <LegendDot color="bg-orange-200"  label="低下" textColor="text-orange-700" />
              <span className="text-xs text-gray-300">|</span>
              <LegendDot color="bg-indigo-200"  label="業績" textColor="text-indigo-600" />
            </div>
          </div>
        </section>

        {/* 営業第一部 乖離詳細 */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">
            営業第一部 — 業績とコンディションの乖離
          </h2>
          <div className="bg-white border border-amber-200 rounded-2xl shadow-sm p-5 space-y-5">
            <p className="text-xs text-gray-500 leading-relaxed">
              業績スコアが高水準を維持している一方で、組織内部のコンディションが低下しています。
              この乖離が続く場合、将来の業績・人材定着への影響が考えられます。
            </p>

            {/* 業績バー */}
            <CompareBar
              label="業績スコア"
              value={salesDept.performanceScore}
              barColor="bg-indigo-300"
              textColor="text-indigo-700"
            />

            {/* 区切り */}
            <div className="flex items-center gap-3">
              <div className="flex-1 border-t border-dashed border-gray-200" />
              <span className="text-xs text-gray-400 shrink-0">コンディション</span>
              <div className="flex-1 border-t border-dashed border-gray-200" />
            </div>

            {/* コンディションバー群 */}
            <div className="space-y-3">
              <CompareBar
                label="心理的安全性"
                value={salesDept.score.psychological_safety}
                barColor="bg-amber-300"
                textColor="text-orange-700"
              />
              <CompareBar
                label="活力"
                value={salesDept.score.vitality}
                barColor="bg-amber-300"
                textColor="text-orange-700"
              />
              <CompareBar
                label="挑戦意欲"
                value={salesDept.score.challenge}
                barColor="bg-amber-200"
                textColor="text-amber-700"
              />
            </div>

            {/* 乖離インジケーター */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3.5 text-center">
              <p className="text-xs text-amber-600 mb-1">業績 と コンディション平均 の乖離幅</p>
              <p className="text-3xl font-bold text-amber-700">
                +{salesDept.performanceScore - condAvg(salesDept)}
              </p>
              <p className="text-xs text-amber-500 mt-1.5 leading-relaxed">
                業績 {salesDept.performanceScore} に対し、コンディション平均 {condAvg(salesDept)}
              </p>
            </div>
          </div>
        </section>

        {/* 管理職の状態 */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">
            管理職の状態
          </h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
            {departments.map((dept) => {
              const mgr = members.find((m) => m.id === dept.managerId)
              if (!mgr) return null
              return (
                <div key={dept.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{mgr.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{dept.name} · 部長</p>
                  </div>
                  {dept.managerWorkloadAlert ? (
                    <div className="text-right shrink-0">
                      <span className="inline-block text-xs font-semibold bg-orange-100 text-orange-700 px-2.5 py-1 rounded-full">
                        業務負荷 要確認
                      </span>
                      <p className="text-xs text-gray-400 mt-1">
                        3ヶ月連続 危険域
                      </p>
                    </div>
                  ) : (
                    <span className="text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full shrink-0">
                      正常
                    </span>
                  )}
                </div>
              )
            })}
          </div>
          <p className="text-xs text-gray-400 mt-2 px-1">
            ※ 管理職の業務負荷は、日報の提出量・部下ケア頻度などから算出（仮指標）
          </p>
        </section>

        {/* AIスタンス注記（受け入れ基準：断定せず状況提示にとどまる） */}
        <div className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-xs text-gray-400 leading-relaxed">
          <p className="font-medium text-gray-500 mb-1">TOTONOEについて</p>
          TOTONOEは組織の状況を可視化し、経営判断を支援します。
          人員配置・組織改編・評価・個別面談の実施など、対応の判断は経営としてのご判断にゆだねられます。
          自動的に人事・配置の変更を行うことはありません。
        </div>

      </div>
    </div>
  )
}

function LegendDot({
  color,
  label,
  textColor,
}: {
  color: string
  label: string
  textColor: string
}) {
  return (
    <span className={`flex items-center gap-1 text-xs ${textColor}`}>
      <span className={`w-3 h-3 rounded ${color} inline-block`} />
      {label}
    </span>
  )
}
