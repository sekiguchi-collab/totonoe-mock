// 共有ダミーデータ — 3画面はすべてここを参照する
// スコア定義は仮定義。実装時に見直す。

import type { StatusKey } from './tokens'

// ---- 型定義 ----

export type ConditionScore = {
  psychological_safety: number // 心理的安全性 0–100（仮定義）
  vitality: number             // 活力（コンディション）0–100（仮定義）
  challenge: number            // 挑戦意欲 0–100（仮定義）
}

export type Member = {
  id: string
  name: string
  role: 'employee' | 'manager' | 'executive'
  department: string
  status: StatusKey
  score: ConditionScore
  isMainCharacter?: boolean // 佐藤さん（Aさん）フラグ
}

export type DailyReport = {
  id: string
  authorId: string
  date: string        // YYYY-MM-DD
  content: string
  isSubmitted: boolean
  aiSummary?: string  // 管理職向けAIサマリー
}

export type Department = {
  id: string
  name: string
  managerId: string
  score: ConditionScore
  performanceScore: number // 業績スコア 0–100（仮定義）
  managerWorkloadAlert: boolean // 管理職負荷アラート
}

// ---- 部署データ ----

export const departments: Department[] = [
  {
    id: 'dept-product',
    name: 'プロダクト開発部',
    managerId: 'member-takahashi',
    score: {
      psychological_safety: 72,
      vitality: 68,
      challenge: 75,
    },
    performanceScore: 70,
    managerWorkloadAlert: true, // 高橋部長：業務負荷アラート3ヶ月連続で危険域（赤）
  },
  {
    id: 'dept-sales',
    name: '営業第一部',
    managerId: 'member-yamada',
    score: {
      psychological_safety: 41, // 低下中（乖離シナリオの主役）
      vitality: 38,             // 低下中
      challenge: 55,
    },
    performanceScore: 88, // 業績は高い — コンディションとの乖離がポイント
    managerWorkloadAlert: false,
  },
  {
    id: 'dept-admin',
    name: '管理部',
    managerId: 'member-ito',
    score: {
      psychological_safety: 80,
      vitality: 76,
      challenge: 62,
    },
    performanceScore: 65,
    managerWorkloadAlert: false,
  },
]

// ---- メンバーデータ ----

export const members: Member[] = [
  // 管理職
  {
    id: 'member-takahashi',
    name: '高橋 誠',
    role: 'manager',
    department: 'プロダクト開発部',
    status: 'yellow', // 負荷アラートのため
    score: { psychological_safety: 60, vitality: 45, challenge: 70 },
  },
  // 佐藤さん（主役・Aさん）
  {
    id: 'member-sato',
    name: '佐藤 あかり',
    role: 'employee',
    department: 'プロダクト開発部',
    status: 'yellow',
    score: { psychological_safety: 68, vitality: 52, challenge: 74 },
    isMainCharacter: true,
  },
  // その他プロダクト開発部メンバー
  {
    id: 'member-suzuki',
    name: '鈴木 健太',
    role: 'employee',
    department: 'プロダクト開発部',
    status: 'green',
    score: { psychological_safety: 82, vitality: 79, challenge: 80 },
  },
  {
    id: 'member-tanaka',
    name: '田中 美咲',
    role: 'employee',
    department: 'プロダクト開発部',
    status: 'green',
    score: { psychological_safety: 77, vitality: 73, challenge: 71 },
  },
  {
    id: 'member-nakamura',
    name: '中村 拓也',
    role: 'employee',
    department: 'プロダクト開発部',
    status: 'green',
    score: { psychological_safety: 80, vitality: 81, challenge: 76 },
  },
  {
    id: 'member-kobayashi',
    name: '小林 さおり',
    role: 'employee',
    department: 'プロダクト開発部',
    status: 'green',
    score: { psychological_safety: 74, vitality: 69, challenge: 68 },
  },
  {
    id: 'member-kato',
    name: '加藤 龍二',
    role: 'employee',
    department: 'プロダクト開発部',
    status: 'green',
    score: { psychological_safety: 78, vitality: 72, challenge: 82 },
  },
  {
    id: 'member-yoshida',
    name: '吉田 麻里',
    role: 'employee',
    department: 'プロダクト開発部',
    status: 'green',
    score: { psychological_safety: 83, vitality: 77, challenge: 73 },
  },
  {
    id: 'member-watanabe',
    name: '渡辺 克彦',
    role: 'employee',
    department: 'プロダクト開発部',
    status: 'green',
    score: { psychological_safety: 76, vitality: 70, challenge: 69 },
  },
  {
    id: 'member-abe',
    name: '阿部 なつみ',
    role: 'employee',
    department: 'プロダクト開発部',
    status: 'red',
    score: { psychological_safety: 44, vitality: 38, challenge: 50 },
  },
  // 他部署（管理職のみ代表として置く）
  {
    id: 'member-yamada',
    name: '山田 浩二',
    role: 'manager',
    department: '営業第一部',
    status: 'green',
    score: { psychological_safety: 55, vitality: 50, challenge: 65 },
  },
  {
    id: 'member-ito',
    name: '伊藤 恵子',
    role: 'manager',
    department: '管理部',
    status: 'green',
    score: { psychological_safety: 80, vitality: 76, challenge: 63 },
  },
]

// ---- 日報データ ----

// 佐藤さんが今日提出した日報（AI生成→本人承認済み）
export const SATO_REPORT_TODAY: DailyReport = {
  id: 'report-sato-today',
  authorId: 'member-sato',
  date: '2026-06-12', // 社員画面：昨日の夜に対話して提出 → 管理職が今朝確認
  content:
    '本日はトラブル対応に終日対応し、設計レビュー資料が未着手です。明日午前に挽回予定ですが、リカバリーのため、データ入力作業を新人の◯◯さんに分担したく、相談させてください。',
  isSubmitted: true,
  aiSummary:
    '突発対応による進捗遅れを懸念。リカバリーのためデータ入力作業の分担を希望しています。',
}

// 他メンバーの過去数日分ダミー日報
export const pastReports: DailyReport[] = [
  {
    id: 'report-suzuki-1',
    authorId: 'member-suzuki',
    date: '2026-06-12',
    content: '本日はAPIの設計レビューを完了。明日は実装フェーズに入ります。',
    isSubmitted: true,
  },
  {
    id: 'report-tanaka-1',
    authorId: 'member-tanaka',
    date: '2026-06-12',
    content: 'ユーザーテストのフィードバック整理。UIの改善点を3点特定しました。',
    isSubmitted: true,
  },
  {
    id: 'report-nakamura-1',
    authorId: 'member-nakamura',
    date: '2026-06-11',
    content: 'スプリント計画会議に参加。タスクの見積もりが完了しました。',
    isSubmitted: true,
  },
  {
    id: 'report-kobayashi-1',
    authorId: 'member-kobayashi',
    date: '2026-06-11',
    content: '本日は定例MTGと資料作成。明日に向けて準備が整っています。',
    isSubmitted: true,
  },
]

// ---- チャットスクリプト（社員画面用） ----
// 固定スクリプト — パターンA

export type ChatTurn = {
  role: 'bot' | 'user'
  text: string
  suggestedReply?: string // 「例文を使う」ボタンの候補テキスト
}

export const chatScript: ChatTurn[] = [
  {
    role: 'bot',
    text: 'お疲れ様です。今日の業務の区切りはいかがですか？よろしければ今の気持ちを教えてください🍵',
  },
  {
    role: 'user',
    text: '今日は一日中トラブル対応で疲れた。もう何もしたくない。',
    suggestedReply: '今日は一日中トラブル対応で疲れた。もう何もしたくない。',
  },
  {
    role: 'bot',
    text: 'トラブル対応、お疲れ様でした。もしそのトラブルがなかったら、本来は今日、何を進める予定でしたか？',
  },
  {
    role: 'user',
    text: '設計レビューの資料作成。',
    suggestedReply: '設計レビューの資料作成。',
  },
  {
    role: 'bot',
    text: 'その資料作成が今日できなかったことで、明日のスケジュールにはどんな影響がありそうですか？',
  },
  {
    role: 'user',
    text: '明日の午前中にやらないと午後のレビューに間に合わない。延期になると来週の実装が全部遅れる。',
    suggestedReply:
      '明日の午前中にやらないと午後のレビューに間に合わない。延期になると来週の実装が全部遅れる。',
  },
  {
    role: 'bot',
    text: '来週全体への影響は心配ですね。明日の午前に間に合わせるために、チームに相談できることや切り出せる作業はありますか？',
  },
  {
    role: 'user',
    text: 'データ入力の部分だけなら、新人のBさんに頼めるかもしれない。',
    suggestedReply: 'データ入力の部分だけなら、新人のBさんに頼めるかもしれない。',
  },
  {
    role: 'bot',
    text: '良い案ですね。日報には「進捗遅れ」の報告だけでなく「リカバリーのためにデータ入力の分担を相談したい」という提案として記録しましょうか？',
  },
  {
    role: 'user',
    text: 'うん、それでお願い。',
    suggestedReply: 'うん、それでお願い。',
  },
]

export const DRAFT_REPORT_TEXT =
  '本日はトラブル対応に終日対応し、設計レビュー資料が未着手です。明日午前に挽回予定ですが、リカバリーのため、データ入力作業を新人の◯◯さんに分担したく、相談させてください。'
