import React from 'react'
import Header from './components/header';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
    <Header />

    <div className="flex flex-1 bg-[#eeeeee]">
        <aside className="flex w-56 shrink-0 flex-col p-2">
        <p className="text-gray-500">Side menu over here</p>
        </aside>

        <main className="flex flex-1 flex-col bg-white p-2">
        <p className="text-gray-400">Container content goes here</p>
        </main>
    </div>
    </div>
  )
}
