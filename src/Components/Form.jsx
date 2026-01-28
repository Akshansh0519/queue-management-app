import React from 'react'
import { MdPersonAdd } from 'react-icons/md'
import { IoMdArrowDropdown } from 'react-icons/io'

function Form({ onAdd }) {
  const [name, setName] = React.useState('')
  const [service, setService] = React.useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !service.trim()) return
    onAdd({ name, service })
    setName('')
    setService('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col gap-4"
      aria-label="Add customer"
    >
      <label className="text-xs text-zinc-400 flex items-center justify-between">
        <span className="font-medium text-zinc-200">Customer name</span>
        <span className="text-xs text-zinc-400">required</span>
      </label>

      <input
        type="text"
        placeholder="e.g. Akshansh"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="bg-zinc-800 text-white placeholder-zinc-500 px-4 py-3 rounded-xl outline-none ring-1 ring-zinc-800 focus:ring-2 focus:ring-indigo-500 transition shadow-inner"
      />

      <label className="text-xs text-zinc-400">Service type</label>
      <div className="relative">
        <select
          value={service}
          className="w-full appearance-none bg-zinc-800 text-white px-4 py-3 pr-10 rounded-xl outline-none ring-1 ring-zinc-800 focus:ring-2 focus:ring-indigo-500 transition"
          onChange={(e) => setService(e.target.value)}
        >
          <option value="">Choose a service</option>
          <option value="Consultation">Consultation</option>
          <option value="Payment">Payment</option>
          <option value="Support">Support</option>
        </select>

        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400">
          <IoMdArrowDropdown />
        </span>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition text-white font-semibold py-3 rounded-xl shadow-md"
        >
          <MdPersonAdd className="w-5 h-5" />
          <span>Add Customer</span>
        </button>

        <button
          type="button"
          onClick={() => { setName(''); setService('') }}
          className="px-4 py-3 rounded-xl bg-zinc-800/70 border border-zinc-700 text-sm text-zinc-300 hover:bg-zinc-800 transition"
        >
          Clear
        </button>
      </div>

      <p className="text-xs text-zinc-400">
        Tip: Use concise names and pick the correct service. Entries will appear in the queue panel.
      </p>
    </form>
  )
}

export default Form
