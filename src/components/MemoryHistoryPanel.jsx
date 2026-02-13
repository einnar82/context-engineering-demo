export default function MemoryHistoryPanel({ history }) {
  if (!history.length) return null
  return (
    <div className="mt-4 rounded-xl border border-purple-800 bg-slate-800/60 p-4">
      <p className="text-sm font-semibold text-purple-400 mb-3">
        Conversation History ({history.length} messages)
      </p>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {history.map((m, i) => (
          <div
            key={i}
            className={`flex gap-2 text-xs ${
              m.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-xs rounded-lg px-3 py-2 ${
                m.role === 'user'
                  ? 'bg-purple-700/50 text-purple-100'
                  : 'bg-slate-700 text-slate-200'
              }`}
            >
              <span className="font-semibold uppercase tracking-wide opacity-60 text-[10px] block mb-0.5">
                {m.role}
              </span>
              {m.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
