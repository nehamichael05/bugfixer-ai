import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import {
  Bug,
  Wrench,
  Copy,
  Check,
  Loader2,
  ChevronDown,
  AlertCircle,
  Terminal,
  Sparkles,
  TriangleAlert
} from 'lucide-react'

const LANGUAGES = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C',
  'C#', 'Go', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'SQL', 'HTML/CSS'
]

const SAMPLE = {
  code: `def divide_numbers(a, b):
    result = a / b
    return result

numbers = [10, 20, 0, 30]
for num in numbers:
    print(divide_numbers(100, num))`,
  error: `ZeroDivisionError: division by zero
  File "main.py", line 2, in divide_numbers
    result = a / b`,
  language: 'Python'
}

export default function App() {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [language, setLanguage] = useState('Python')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const [copied, setCopied] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  const handleFix = async () => {
    if (!code.trim()) { setApiError('Please paste your broken code!'); return }
    if (!error.trim()) { setApiError('Please paste the error message!'); return }
    setApiError('')
    setResult('')
    setLoading(true)

    try {
      const res = await fetch(`${API_URL}/fix`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, error, language })
      })
      if (!res.ok) throw new Error('Fix failed. Please try again.')
      const data = await res.json()
      setResult(data.result)
    } catch (err) {
      setApiError(err.message || 'Something went wrong. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    // Extract just the fixed code block
    const match = result.match(/```[\w]*\n([\s\S]*?)```/)
    const textToCopy = match ? match[1] : result
    navigator.clipboard.writeText(textToCopy)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const loadSample = () => {
    setCode(SAMPLE.code)
    setError(SAMPLE.error)
    setLanguage(SAMPLE.language)
    setResult('')
    setApiError('')
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3]">

      {/* Nav */}
      <nav className="border-b border-[#21262d] bg-[#161b22] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#f85149] to-[#ff9a3c] flex items-center justify-center">
              <Bug size={16} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight">BugFixer</span>
              <span className="text-[#f85149] font-bold text-lg"> AI</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#8b949e] text-sm">
            <Sparkles size={14} className="text-[#ff9a3c]" />
            <span>Powered by Claude AI</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="text-center py-10 px-4">
        <div className="inline-flex items-center gap-2 bg-[#161b22] border border-[#21262d] rounded-full px-4 py-1.5 text-xs text-[#8b949e] mb-5">
          <span className="w-2 h-2 rounded-full bg-[#f85149] animate-pulse"></span>
          AI-Powered Bug Fixer
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Paste the bug,
          <br />
          <span className="bg-gradient-to-r from-[#f85149] to-[#ff9a3c] bg-clip-text text-transparent">
            get the fix
          </span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto">
          Share your broken code and the error message. Claude AI will explain what went wrong and hand you back working code — instantly.
        </p>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* LEFT — Inputs */}
          <div className="flex flex-col gap-4">

            {/* Broken Code */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#21262d] bg-[#0d1117]">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                  </div>
                  <Terminal size={13} className="text-[#8b949e]" />
                  <span className="text-xs text-[#8b949e] font-mono">broken-code.{language.toLowerCase()}</span>
                </div>

                {/* Language picker */}
                <div className="relative">
                  <button
                    onClick={() => setLangOpen(!langOpen)}
                    className="flex items-center gap-2 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] rounded-lg px-3 py-1.5 text-xs font-mono text-[#c9d1d9] transition-colors"
                  >
                    {language}
                    <ChevronDown size={12} />
                  </button>
                  {langOpen && (
                    <div className="absolute right-0 top-9 z-50 bg-[#161b22] border border-[#30363d] rounded-xl shadow-xl overflow-hidden w-40 max-h-56 overflow-y-auto">
                      {LANGUAGES.map(lang => (
                        <button
                          key={lang}
                          onClick={() => { setLanguage(lang); setLangOpen(false) }}
                          className={`w-full text-left px-4 py-2 text-xs font-mono hover:bg-[#21262d] transition-colors ${lang === language ? 'text-[#f85149] bg-[#21262d]' : 'text-[#c9d1d9]'}`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <textarea
                value={code}
                onChange={e => { setCode(e.target.value); setApiError('') }}
                placeholder={`// Paste your broken ${language} code here...`}
                className="w-full h-52 bg-[#0d1117] text-[#e6edf3] font-mono text-sm px-5 py-4 leading-relaxed placeholder-[#484f58] border-none focus:outline-none"
                spellCheck={false}
              />

              <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#21262d] bg-[#0d1117]">
                <button
                  onClick={loadSample}
                  className="text-xs text-[#8b949e] hover:text-[#f85149] transition-colors flex items-center gap-1.5"
                >
                  <Bug size={11} />
                  Load sample bug
                </button>
                <span className="text-xs text-[#484f58] font-mono">{code.length} chars</span>
              </div>
            </div>

            {/* Error Message */}
            <div className="bg-[#161b22] border border-[#3d1a1a] rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#3d1a1a] bg-[#1a0f0f]">
                <TriangleAlert size={13} className="text-[#f85149]" />
                <span className="text-xs text-[#f85149] font-mono">error-message</span>
              </div>
              <textarea
                value={error}
                onChange={e => { setError(e.target.value); setApiError('') }}
                placeholder={`Paste the error or exception you're seeing...\n\ne.g. TypeError: cannot read properties of undefined`}
                className="w-full h-32 bg-[#110a0a] text-[#ffa198] font-mono text-sm px-5 py-4 leading-relaxed placeholder-[#5a3030] border-none focus:outline-none"
                spellCheck={false}
              />
            </div>

            {/* API Error */}
            {apiError && (
              <div className="flex items-center gap-2 bg-[#3d1a1a] border border-[#f85149]/40 rounded-xl px-4 py-3 text-[#f85149] text-sm">
                <AlertCircle size={14} />
                {apiError}
              </div>
            )}

            {/* Submit */}
            <button
              onClick={handleFix}
              disabled={loading}
              className="w-full py-4 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2
                bg-gradient-to-r from-[#f85149] to-[#ff9a3c] hover:opacity-90 active:scale-[0.99]
                disabled:opacity-50 disabled:cursor-not-allowed text-white shadow-lg shadow-[#f85149]/20"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Fixing your bug...
                </>
              ) : (
                <>
                  <Wrench size={16} />
                  Fix My Bug
                </>
              )}
            </button>
          </div>

          {/* RIGHT — Output */}
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#21262d] bg-[#0d1117]">
              <div className="flex items-center gap-2 text-xs text-[#8b949e]">
                <Wrench size={13} className="text-[#ff9a3c]" />
                <span>Fixed Code Output</span>
              </div>
              {result && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs text-[#8b949e] hover:text-[#f85149] transition-colors"
                >
                  {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                  {copied ? 'Copied!' : 'Copy fix'}
                </button>
              )}
            </div>

            <div className="flex-1 p-5 overflow-y-auto min-h-80 max-h-[620px]">
              {loading && (
                <div className="flex flex-col items-center justify-center h-64 gap-4">
                  <div className="w-10 h-10 rounded-full border-2 border-[#f85149] border-t-transparent animate-spin"></div>
                  <div className="text-center">
                    <p className="text-[#c9d1d9] text-sm font-medium">Squashing your bug...</p>
                    <p className="text-[#484f58] text-xs mt-1">Claude is analyzing the error and writing the fix</p>
                  </div>
                </div>
              )}

              {!loading && !result && (
                <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#21262d] flex items-center justify-center">
                    <Bug size={28} className="text-[#30363d]" />
                  </div>
                  <div>
                    <p className="text-[#484f58] text-sm">Your fix will appear here</p>
                    <p className="text-[#30363d] text-xs mt-1">Paste your broken code + error on the left</p>
                  </div>
                </div>
              )}

              {!loading && result && (
                <div className="result-content">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {[
            { icon: '🔍', label: 'Root Cause Analysis' },
            { icon: '🛠️', label: 'Instant Fix' },
            { icon: '📋', label: 'Copy Fixed Code' },
            { icon: '💬', label: 'Plain English Explanation' },
            { icon: '⚡', label: '15+ Languages' },
          ].map(f => (
            <div key={f.label} className="flex items-center gap-2 bg-[#161b22] border border-[#21262d] rounded-full px-4 py-2 text-xs text-[#8b949e]">
              <span>{f.icon}</span>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#484f58]">
        <p>Built with React + FastAPI + Claude AI</p>
      </footer>
    </div>
  )
}
