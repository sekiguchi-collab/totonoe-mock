import { useState, useEffect, useRef } from 'react'
import { chatScript, DRAFT_REPORT_TEXT } from '../mockData'

type Message = { role: 'bot' | 'user'; text: string }
type Phase = 'chat' | 'draft' | 'submitted'

// chatScript は bot/user が交互に並ぶ (偶数=bot, 奇数=user)
const botTurns  = chatScript.filter((_, i) => i % 2 === 0) // 5件
const userTurns = chatScript.filter((_, i) => i % 2 === 1) // 5件

function BotAvatar() {
  return (
    <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-base shrink-0">
      🍵
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-3">
      <BotAvatar />
      <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-4 py-3.5 shadow-sm">
        <div className="flex gap-1 items-center">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function EmployeeScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: botTurns[0].text },
  ])
  const [turnIndex, setTurnIndex] = useState(0)   // 現在待機中のユーザーターン (0–4)
  const [phase, setPhase] = useState<Phase>('chat')
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [draftText, setDraftText] = useState(DRAFT_REPORT_TEXT)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping, phase])

  function handleSend(text: string) {
    const trimmed = text.trim()
    if (!trimmed || isTyping || phase !== 'chat') return

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
    setInputValue('')

    const current = turnIndex

    if (current === userTurns.length - 1) {
      // 最終ユーザーターン → 日報案を生成（typing演出してからdraftへ）
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setPhase('draft')
      }, 1800)
    } else {
      // 次のbotメッセージを表示
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages((prev) => [
          ...prev,
          { role: 'bot', text: botTurns[current + 1].text },
        ])
        setTurnIndex(current + 1)
      }, 1200)
    }
  }

  const suggestion =
    phase === 'chat' && !isTyping
      ? userTurns[turnIndex]?.suggestedReply
      : undefined

  return (
    <div className="flex-1 flex flex-col overflow-hidden max-w-2xl mx-auto w-full">
      {/* プライバシー通知（受け入れ基準：AIとのやり取りは共有されない旨の明示） */}
      <div className="bg-brand-50 border-b border-brand-100 px-4 py-2 flex items-center gap-2 text-xs text-brand-700 shrink-0">
        <span className="text-base leading-none">🔒</span>
        <span>AIとのやり取りは、あなたが提出した日報以外は誰にも共有されません</span>
      </div>

      {/* チャット履歴 */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <p className="text-center text-xs text-gray-400 mb-5">18:00 · TOTONOEからの通知</p>

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-end gap-2 mb-3 ${
              msg.role === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            {msg.role === 'bot' && <BotAvatar />}
            <div
              className={[
                'max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm',
                msg.role === 'bot'
                  ? 'bg-white border border-gray-100 rounded-bl-sm text-gray-700'
                  : 'bg-brand-500 text-white rounded-br-sm',
              ].join(' ')}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && <TypingIndicator />}

        {/* 日報案（受け入れ基準：編集してから提出できる） */}
        {phase === 'draft' && (
          <div className="mt-2 mb-2 bg-white border border-brand-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg leading-none">📝</span>
              <span className="text-sm font-semibold text-brand-700">日報案を作成しました</span>
            </div>
            <p className="text-xs text-gray-400 mb-3 ml-7">
              内容を確認・修正してから提出してください
            </p>

            {/* 受け入れ基準：「進捗遅れ→分担の相談」への変換が見える */}
            <div className="mb-3 ml-0.5 text-xs text-gray-400 bg-gray-50 rounded-lg px-3 py-2">
              💡 「進捗遅れの報告」が「データ入力の分担を相談したい」という提案として記録されています
            </div>

            <textarea
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              rows={5}
              className="w-full text-sm text-gray-700 border border-gray-200 rounded-xl p-3 resize-none focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 leading-relaxed"
            />
            <div className="mt-3 flex items-center gap-3">
              <button
                onClick={() => setPhase('submitted')}
                className="flex-1 bg-brand-500 text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-brand-600 transition-colors"
              >
                提出する
              </button>
              <button
                onClick={() => setDraftText(DRAFT_REPORT_TEXT)}
                className="text-xs text-gray-400 hover:text-gray-500 transition-colors whitespace-nowrap"
              >
                元に戻す
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2.5 text-center">
              ※ 日報として提出した内容のみ上長に共有されます
            </p>
          </div>
        )}

        {/* 提出完了 */}
        {phase === 'submitted' && (
          <div className="mt-2 mb-2 bg-brand-50 border border-brand-200 rounded-2xl p-6 text-center shadow-sm">
            <div className="text-4xl mb-3">✅</div>
            <p className="font-semibold text-brand-700 text-base">日報を提出しました</p>
            <p className="text-xs text-gray-500 mt-1.5">
              提出した内容が高橋部長に共有されました。お疲れ様でした！
            </p>
            <div className="mt-4 bg-white rounded-xl border border-brand-100 p-4 text-left">
              <p className="text-xs text-gray-400 mb-1.5 font-medium">提出した日報</p>
              <p className="text-sm text-gray-700 leading-relaxed">{draftText}</p>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* 入力エリア */}
      {phase === 'chat' && (
        <div className="shrink-0 border-t border-gray-100 bg-white px-4 py-3">
          {/* 例文ボタン */}
          {suggestion && (
            <button
              onClick={() => handleSend(suggestion)}
              disabled={isTyping}
              className="w-full mb-2.5 text-left bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-xl px-4 py-2.5 transition-colors disabled:opacity-50"
            >
              <span className="text-xs text-brand-500 font-medium block mb-0.5">
                例文を使う
              </span>
              <span className="text-sm text-gray-700 leading-snug">{suggestion}</span>
            </button>
          )}
          {/* 自由入力 */}
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && !isTyping) handleSend(inputValue)
              }}
              placeholder={isTyping ? '返答を考えています...' : 'メッセージを入力'}
              disabled={isTyping}
              className="flex-1 text-sm border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 disabled:bg-gray-50 disabled:text-gray-400"
            />
            <button
              onClick={() => handleSend(inputValue)}
              disabled={!inputValue.trim() || isTyping}
              className="bg-brand-500 text-white rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-brand-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              送信
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
