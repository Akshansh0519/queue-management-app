import React from 'react'

function Queue({ queue, updateStatus, removeFromQueue }) {
  const getStatusStyles = (status) => {
    switch (status) {
      case 'Waiting':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
      case 'Ongoing':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30'
      case 'Completed':
        return 'bg-green-500/10 text-green-400 border-green-500/30'
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/30'
    }
  }

  const statusDot = (status) => {
    switch (status) {
      case 'Waiting':
        return 'bg-yellow-400'
      case 'Ongoing':
        return 'bg-blue-400'
      case 'Completed':
        return 'bg-emerald-400'
      default:
        return 'bg-zinc-500'
    }
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Current Queue</h2>
        <div className="text-sm text-zinc-400">{queue.length} entries</div>
      </div>

      {queue.length === 0 ? (
        <div className="py-12 rounded-xl border border-zinc-800 bg-zinc-900/40 flex flex-col items-center justify-center">
          <div className="text-zinc-400 mb-3">No customers in the queue</div>
          <div className="text-xs text-zinc-500">Add customers using the form on the left.</div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {queue.map((customer) => (
            <div
              key={customer.id}
              className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-800/60 border border-zinc-700 hover:border-zinc-600 transition shadow-sm"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold ${statusDot(customer.status)} text-zinc-900`}
                    aria-hidden
                  >
                    {customer.name ? customer.name.trim().split(' ').map(n=>n[0]).slice(0,2).join('') : 'CU'}
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-medium truncate">{customer.name}</h3>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${getStatusStyles(customer.status)}`}>
                      {customer.status}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 truncate">Service: {customer.service}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {customer.status !== 'Completed' && (
                  <button
                    onClick={() => updateStatus(customer.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition text-white text-sm"
                  >
                    {customer.status === 'Waiting' ? 'Start' : 'Complete'}
                  </button>
                )}

                <button
                  onClick={() => removeFromQueue(customer.id)}
                  className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 active:scale-[0.98] transition text-white text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Queue
