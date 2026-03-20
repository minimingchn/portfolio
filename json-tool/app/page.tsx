'use client'

import { useState } from 'react'

export default function Home() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [stats, setStats] = useState({ lines: 0, size: 0 })

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(input)
      const formatted = JSON.stringify(parsed, null, 2)
      setOutput(formatted)
      setError('')
      updateStats(formatted)
    } catch (e) {
      setError((e as Error).message)
      setOutput('')
    }
  }

  const minifyJSON = () => {
    try {
      const parsed = JSON.parse(input)
      const minified = JSON.stringify(parsed)
      setOutput(minified)
      setError('')
      updateStats(minified)
    } catch (e) {
      setError((e as Error).message)
      setOutput('')
    }
  }

  const validateJSON = () => {
    try {
      JSON.parse(input)
      setError('')
      setOutput('✅ JSON 格式有效！')
    } catch (e) {
      setError(`❌ 格式错误：${(e as Error).message}`)
      setOutput('')
    }
  }

  const updateStats = (text: string) => {
    setStats({
      lines: text.split('\n').length,
      size: new Blob([text]).size,
    })
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output)
    alert('已复制到剪贴板！')
  }

  const clearAll = () => {
    setInput('')
    setOutput('')
    setError('')
    setStats({ lines: 0, size: 0 })
  }

  const loadExample = () => {
    const example = JSON.stringify(
      {
        name: '示例数据',
        version: '1.0.0',
        features: ['格式化', '验证', '压缩', '复制'],
        author: { name: '开发者', email: 'dev@example.com' },
      },
      null,
      2
    )
    setInput(example)
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">
            📋 JSON 格式化工具
          </h1>
          <p className="text-gray-600 mt-1">
            免费在线 JSON 格式化、验证、压缩工具
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Toolbar */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={formatJSON}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              格式化
            </button>
            <button
              onClick={minifyJSON}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              压缩
            </button>
            <button
              onClick={validateJSON}
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
            >
              验证
            </button>
            <button
              onClick={copyToClipboard}
              disabled={!output}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition disabled:opacity-50"
            >
              复制
            </button>
            <button
              onClick={clearAll}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              清空
            </button>
            <button
              onClick={loadExample}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
            >
              加载示例
            </button>
          </div>
        </div>

        {/* Editor Area */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input */}
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold text-gray-900">输入</h2>
              <span className="text-sm text-gray-500">
                {input.split('\n').length} 行 | {new Blob([input]).size} 字节
              </span>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="在此粘贴或输入 JSON..."
              className="w-full h-96 p-3 border border-gray-300 rounded font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Output */}
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold text-gray-900">输出</h2>
              {stats.lines > 0 && (
                <span className="text-sm text-gray-500">
                  {stats.lines} 行 | {stats.size} 字节
                </span>
              )}
            </div>
            <textarea
              value={output}
              readOnly
              placeholder="结果将显示在这里..."
              className="w-full h-96 p-3 border border-gray-300 rounded font-mono text-sm bg-gray-50"
            />
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className={`mt-6 p-4 rounded-lg ${error.startsWith('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {error}
          </div>
        )}

        {/* Features */}
        <div className="mt-12 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">功能特点</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <div>
                <h4 className="font-medium">格式化</h4>
                <p className="text-sm text-gray-600">美化 JSON，增加可读性</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <div>
                <h4 className="font-medium">压缩</h4>
                <p className="text-sm text-gray-600">移除空格，减小体积</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-purple-600 mr-2">✓</span>
              <div>
                <h4 className="font-medium">验证</h4>
                <p className="text-sm text-gray-600">检查 JSON 格式是否正确</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-orange-600 mr-2">✓</span>
              <div>
                <h4 className="font-medium">复制</h4>
                <p className="text-sm text-gray-600">一键复制到剪贴板</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-red-600 mr-2">✓</span>
              <div>
                <h4 className="font-medium">清空</h4>
                <p className="text-sm text-gray-600">快速清空输入输出</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-gray-600 mr-2">✓</span>
              <div>
                <h4 className="font-medium">示例</h4>
                <p className="text-sm text-gray-600">加载示例快速体验</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 JSON 格式化工具 | 全栈开发者作品
          </p>
        </div>
      </footer>
    </main>
  )
}
