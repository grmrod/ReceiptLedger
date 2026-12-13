import React from 'react';
import { Bell, ChevronRight, Search, Sparkles } from 'lucide-react';

function TierButton() {
  return (
    <button
      type="button"
      className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 py-1 pr-1 pl-3 text-sm font-medium text-gray-800 transition hover:bg-gray-200/70"
    >
      <span>Upgrade</span>
      <span className="flex items-center gap-1 rounded-md bg-gray-950 px-2.5 py-1 text-xs font-semibold text-white">
        <Sparkles size={13} className="text-amber-300" />
        <span>Pro</span>
      </span>
    </button>
  );
}

function SearchInput() {
  return (
    <label className="relative flex max-w-md flex-1 items-center rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-700 transition focus-within:border-gray-400 focus-within:bg-white">
      <Search size={15} className="mr-2 shrink-0 text-gray-400" />
      <input
        type="search"
        placeholder="Search for feature"
        aria-label="Search for feature"
        className="w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
      />
    </label>
  );
}

function NotificationButton() {
  return (
    <button
      type="button"
      aria-label="Notifications"
      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition hover:bg-gray-50"
    >
      <Bell size={16} />
    </button>
  );
}

function ProfileButton() {
  return (
    <button
      type="button"
      className="flex shrink-0 items-center gap-2.5 rounded-full border border-gray-200 bg-gray-50 py-1 pr-2.5 pl-1 text-left transition hover:bg-gray-100"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
        J
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="text-xs font-semibold text-gray-900">Johnathan Doe</span>
        <span className="text-[11px] font-medium text-teal-600">@johnny.doe</span>
      </span>
      <ChevronRight size={15} className="text-gray-400" />
    </button>
  );
}

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-2.5">
      <div className="flex shrink-0 items-center gap-3">
        <span className="text-base font-bold tracking-tight text-gray-950">
          Receipt Ledger
        </span>
        <span className="hidden text-gray-300 md:inline">/</span>
        <span className="hidden text-xs font-medium text-gray-500 md:inline">
          Dashboard / Home
        </span>
      </div>

      <div className='flex-1 flex flex-col'>
        <SearchInput />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <TierButton />
        <NotificationButton />
        <ProfileButton />
      </div>
    </header>
  );
}