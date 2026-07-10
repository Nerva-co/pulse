import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { suggestedQuestions, nervaAnswers } from '@/data/mockData'
import type { ChatMessage } from '@/types'
import { useApp } from '@/context/AppContext'
import { Brain, Send, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useNavigate } from 'react-router-dom'

export function AskNervaPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'I am Nerva Brain — your financial reasoning layer for MARABCO.\n\nAsk about cash, close blockers, VAT risk, collections, or what management should focus on this week.',
    },
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const { pushToast, client } = useApp()
  const navigate = useNavigate()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, thinking])

  const ask = async (question: string) => {
    const q = question.trim()
    if (!q || thinking) return

    setInput('')
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', content: q }])
    setThinking(true)

    await new Promise((r) => setTimeout(r, 900))

    const answer =
      nervaAnswers[q] ??
      ({
        id: `a-${Date.now()}`,
        role: 'assistant' as const,
        content: `Based on ${client.name}'s July 2026 financial signals:\n\nI analyzed your question against close progress (87%), cash runway (7.8 months), and 7 active business signals.\n\nThe strongest related findings are VAT exposure of SAR 84,300, overdue receivables of SAR 640K, and 3 close items requiring professional judgment.\n\nTry one of the suggested questions for a structured deep-dive.`,
        actions: [
          { label: 'View Signals', type: 'navigate' },
          { label: 'Open Close', type: 'navigate' },
        ],
      })

    setMessages((prev) => [...prev, { ...answer, id: `a-${Date.now()}` }])
    setThinking(false)
  }

  const handleAction = (label: string, type: string) => {
    if (type === 'navigate') {
      if (label.includes('Close')) navigate('/close')
      else if (label.includes('Command')) navigate('/command')
      else if (label.includes('Signal')) navigate('/signals')
      else navigate('/reports')
      return
    }
    if (type === 'report') {
      navigate('/reports')
      pushToast(`${label}…`, 'info')
      return
    }
    pushToast(`${label} started.`, 'info')
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <Card className="flex min-h-[560px] flex-col overflow-hidden">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-nerva/10">
            <Brain className="h-4 w-4 text-nerva" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink">Nerva Brain</h3>
            <p className="text-xs text-muted">Financial reasoning · {client.name} · July 2026</p>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}
            >
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap',
                  m.role === 'user'
                    ? 'bg-ink text-white'
                    : 'border border-border bg-surface text-ink',
                )}
              >
                {m.content}
                {m.actions && m.actions.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {m.actions.map((a) => (
                      <Button
                        key={a.label}
                        size="sm"
                        variant={m.role === 'assistant' ? 'primary' : 'outline'}
                        onClick={() => handleAction(a.label, a.type)}
                      >
                        {a.label}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {thinking && (
            <div className="flex items-center gap-2 text-sm text-muted">
              <Sparkles className="h-4 w-4 animate-pulse text-nerva" />
              Nerva is analyzing financial signals…
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            ask(input)
          }}
          className="flex gap-2 border-t border-border p-4"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about cash, close, VAT, collections…"
            className="h-11 flex-1 rounded-xl border border-border bg-surface px-4 text-sm outline-none focus:border-nerva/40 focus:ring-2 focus:ring-nerva/10"
          />
          <Button type="submit" disabled={!input.trim() || thinking}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </Card>

      <div className="space-y-4">
        <Card className="p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Suggested questions
          </p>
          <div className="space-y-2">
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                onClick={() => ask(q)}
                className="w-full rounded-xl border border-border bg-card px-3 py-2.5 text-left text-xs leading-relaxed text-ink transition-colors hover:border-nerva/30 hover:bg-nerva-soft/40 cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Financial context
          </p>
          <div className="space-y-2.5 text-sm">
            <ContextRow label="Health score" value="82 / 100" />
            <ContextRow label="Close progress" value="87%" />
            <ContextRow label="Cash runway" value="7.8 months" />
            <ContextRow label="Active signals" value="7" />
            <ContextRow label="VAT exposure" value="SAR 84,300" />
            <ContextRow label="Overdue AR" value="SAR 640K" />
          </div>
        </Card>
      </div>
    </div>
  )
}

function ContextRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-muted">{label}</span>
      <span className="font-medium text-ink">{value}</span>
    </div>
  )
}
