import { Bell, ChevronDown, Settings } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
      <header className="flex items-center justify-center p-4">
      <div className="flex items-center gap-3 px-6 py-3 bg-gray-100 rounded-full max-w-fit">
        <button className="flex items-center justify-center p-2 text-gray-800 hover:bg-gray-200 rounded-lg transition">
          <Settings size={24} className="text-blue-900" strokeWidth={1.5} />
        </button>

        <button className="flex items-center justify-center p-2 text-gray-800 hover:bg-gray-200 rounded-lg transition">
          <Bell size={24} className="text-blue-900" strokeWidth={1.5} />
        </button>

        <div className="w-px h-6 bg-neutral-300/14 mx-2"></div>

        <div className="flex items-center gap-2 px-3 py-1 cursor-pointer hover:bg-gray-200 rounded-lg transition">
          <div className="flex items-center justify-center w-8 h-8 bg-cyan-200 rounded-full">
            <span className="text-sm font-semibold text-cyan-600">A</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold text-gray-800">AB Manufacture M...</span>
            <ChevronDown size={18} className="text-gray-600" strokeWidth={2} />
          </div>
        </div>

        <div className="w-px h-6 bg-neutral-300/14 mx-2"></div>

        <div className="flex items-center justify-center w-10 h-10 rounded-full overflow-hidden bg-yellow-400 border-2 border-gray-200">
          <Image src="/person-yellow-shirt.png" alt="Profile" width={44} height={44} className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  )
}

export default Header
