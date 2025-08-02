import React from 'react'
import { ChevronDownIcon, Bars3Icon, MagnifyingGlassIcon, UserIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';

function TopNavigation() {
    return (
        <nav className="bg-white border-b border-gray-100">
            {/* Top Navigation Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Left - Hamburger Menu */}
                    <div className="flex items-center">
                        <button className="p-2 pl-5 pr-5 rounded-3xl border-1 border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100  ">
                            <Bars3Icon className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Center - Logo */}
                    <div className="flex-1 flex justify-center">
                        <h1 className="text-2xl font-bold text-gray-900 tracking-wide">
                            OAATH
                        </h1>
                    </div>

                    {/* Right - User & Cart Icons */}
                    <div className="flex items-center space-x-4">
                        <button className="p-2  rounded-3xl border-1 border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100">
                            <UserIcon className="h-6 w-6" />
                        </button>
                        <button className="p-2 rounded-3xl border-1 border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100 relative">
                            <ShoppingBagIcon className="h-6 w-6" />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                2
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Navigation Bar */}
            <div className="border-b border-gray-200 pb-3">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-14">
                        {/* Left - Categories & New Product Dropdowns */}
                        <div className="flex items-center space-x-3">
                            <div className="relative group">
                                <button className=" rounded-3xl border-1 border-gray-300 flex items-center space-x-1 text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                    <span>CATEGORIES</span>
                                    <ChevronDownIcon className="h-4 w-4" />
                                </button>
                                {/* Dropdown menu would go here */}
                            </div>

                            <div className="relative group">
                                <button className=" rounded-3xl border-1 border-gray-300 flex items-center space-x-1 text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                    <span>NEW PRODUCT</span>
                                    <ChevronDownIcon className="h-4 w-4" />
                                </button>
                                {/* Dropdown menu would go here */}
                            </div>

                            {/* Search Bar */}
                            <div className="relative">
                                <div className="flex items-center ">
                                    <input
                                        type="text"
                                        placeholder="SEARCH..."
                                        className="w-64 px-4 py-2 text-sm bg-white rounded-3xl border-1 border-gray-300  focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-400"
                                        onFocus={() => setIsSearchFocused(true)}
                                        onBlur={() => setIsSearchFocused(false)}
                                    />
                                    <button className=" absolute right-3 top-1/2 transform -translate-y-1/2">
                                        <MagnifyingGlassIcon className="h-4 w-4 text-gray-400" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right - Main Navigation Links */}
                        <div className=" flex items-center space-x-3">
                            <a href="#" className="rounded-3xl border-1 border-gray-300 text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                MEN
                            </a>
                            <a href="#" className="rounded-3xl border-1 border-gray-300 text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                WOMEN
                            </a>
                            <a href="#" className="rounded-3xl border-1 border-gray-300 text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                CHILDREN
                            </a>
                            <a href="#" className="rounded-3xl border-1 border-gray-300 text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                POPULAR
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default TopNavigation




