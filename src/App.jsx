import React, { useState, useMemo } from 'react'
import { HiOutlineQueueList } from 'react-icons/hi2'
import Queue from './Components/Queue.jsx'
import Form from './Components/Form.jsx'

export default function App() {
  const [queue, setQueue] = useState([])

  const addToQueue = (customer) => {
    setQueue([...queue, { id: Date.now(), ...customer, status: 'Waiting' }])
  }

  const updateStatus = (customerId) => {
    setQueue((prevQueue) =>
      prevQueue.map((customer) => {
        if (customer.id !== customerId) return customer

        if (customer.status === 'Waiting') return { ...customer, status: 'Ongoing' }

        if (customer.status === 'Ongoing') return { ...customer, status: 'Completed' }

        return customer
      })
    )
  }

  const removeFromQueue = (customerId) => {
    setQueue(queue.filter((customer) => customer.id !== customerId))
  }

  const stats = useMemo(() => {
    return {
      total: queue.length,
      waiting: queue.filter((c) => c.status === 'Waiting').length,
      ongoing: queue.filter((c) => c.status === 'Ongoing').length,
      completed: queue.filter((c) => c.status === 'Completed').length,
    }
  }, [queue])

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-900 to-black text-white antialiased">
      <header className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 p-2 shadow-lg">
              <HiOutlineQueueList className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Queue Management
              </h1>
              <p className="text-sm text-zinc-300 mt-1">
                Manage customers smoothly — simple and reliable.
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2 bg-zinc-800/60 backdrop-blur-sm px-3 py-2 rounded-lg border border-zinc-700">
              <span className="text-xs text-zinc-300">Total</span>
              <span className="text-sm font-semibold text-white">{stats.total}</span>
            </div>
            <div className="flex items-center gap-2 bg-yellow-600/10 px-3 py-2 rounded-lg border border-yellow-700/20">
              <span className="text-xs text-yellow-300">Waiting</span>
              <span className="text-sm font-semibold">{stats.waiting}</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-600/10 px-3 py-2 rounded-lg border border-blue-700/20">
              <span className="text-xs text-blue-300">Ongoing</span>
              <span className="text-sm font-semibold">{stats.ongoing}</span>
            </div>
            <div className="flex items-center gap-2 bg-green-600/10 px-3 py-2 rounded-lg border border-green-700/20">
              <span className="text-xs text-emerald-300">Completed</span>
              <span className="text-sm font-semibold">{stats.completed}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4">
            <div className="sticky top-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 shadow-xl backdrop-blur-md">
              <h2 className="text-lg font-semibold text-indigo-300 mb-3">Add Customer</h2>
              <div className="text-sm text-zinc-300 mb-4">
                Enter customer details and select service. New entries join at the end of the queue.
              </div>
              <Form onAdd={addToQueue} />
            </div>
          </aside>

          <section className="lg:col-span-8">
            <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 shadow-xl backdrop-blur-md">
              <Queue
                queue={queue}
                updateStatus={updateStatus}
                removeFromQueue={removeFromQueue}
              />
            </div>
          </section>
        </div>

        {/* mobile stats */}
        <div className="mt-6 flex gap-3 justify-center lg:hidden">
          <div className="flex items-center gap-2 bg-zinc-800/60 px-4 py-2 rounded-lg border border-zinc-700">
            <span className="text-xs text-zinc-300">Total</span>
            <span className="text-sm font-semibold text-white">{stats.total}</span>
          </div>
          <div className="flex items-center gap-2 bg-yellow-600/10 px-4 py-2 rounded-lg border border-yellow-700/20">
            <span className="text-xs text-yellow-300">W</span>
            <span className="text-sm font-semibold">{stats.waiting}</span>
          </div>
          <div className="flex items-center gap-2 bg-blue-600/10 px-4 py-2 rounded-lg border border-blue-700/20">
            <span className="text-xs text-blue-300">O</span>
            <span className="text-sm font-semibold">{stats.ongoing}</span>
          </div>
          <div className="flex items-center gap-2 bg-green-600/10 px-4 py-2 rounded-lg border border-green-700/20">
            <span className="text-xs text-emerald-300">C</span>
            <span className="text-sm font-semibold">{stats.completed}</span>
          </div>
        </div>
      </main>
    </div>
  )
}
