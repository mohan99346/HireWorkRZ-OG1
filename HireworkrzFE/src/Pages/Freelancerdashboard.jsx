import React, { useState } from "react";
import {
  Bell,
  MessageSquare,
  DollarSign,
  Briefcase,
  User,
  LayoutDashboard,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function FreelancerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-full w-64 bg-white shadow-md flex flex-col justify-between transform transition-transform duration-300 z-50
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div>
          <div className="p-6 border-b flex justify-between items-center lg:block">
            <h1 className="text-xl font-bold text-blue-600">HireWorkrz</h1>
            <button
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="p-4 space-y-3">
            <a
              href="#"
              className="flex items-center space-x-2 p-3 rounded-lg bg-blue-50 text-blue-600 font-medium"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </a>
            <a href="#" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-100">
              <Briefcase className="w-5 h-5" />
              <span>Projects</span>
            </a>
            <a href="#" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-100">
              <DollarSign className="w-5 h-5" />
              <span>Earnings</span>
            </a>
            <a href="#" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-100">
              <MessageSquare className="w-5 h-5" />
              <span>Messages</span>
            </a>
            <a href="#" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-100">
              <User className="w-5 h-5" />
              <span>Profile</span>
            </a>
            <a href="#" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-100">
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </a>
          </nav>
        </div>

        <div className="p-4 border-t">
          <button className="flex items-center space-x-2 w-full p-3 rounded-lg hover:bg-red-50 text-red-600">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 lg:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center bg-white shadow-md px-6 py-4">
          <div className="flex items-center space-x-4">
            {/* Hamburger for mobile */}
            <button
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold">Freelancer Dashboard</h2>
          </div>
          <div className="flex items-center space-x-4">
            <Bell className="w-6 h-6 cursor-pointer text-gray-600 hover:text-gray-900" />
            <MessageSquare className="w-6 h-6 cursor-pointer text-gray-600 hover:text-gray-900" />
            <div className="flex items-center space-x-2">
              <User className="w-8 h-8 text-gray-500" />
              <span className="font-medium">Mohan</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Earnings Overview */}
          <div className="bg-white p-6 rounded-2xl shadow-md col-span-1 lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4">Earnings Overview</h2>
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-red-300 p-4 rounded-xl flex flex-col items-center">
                <DollarSign className="text-green-600 w-8 h-8 mb-2" />
                <p className="text-xl font-bold">₹25,000</p>
                <p className="text-sm text-gray-600">This Month</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl flex flex-col items-center">
                <DollarSign className="text-blue-600 w-8 h-8 mb-2" />
                <p className="text-xl font-bold">₹1,20,000</p>
                <p className="text-sm text-gray-600">Total Earnings</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-xl flex flex-col items-center">
                <DollarSign className="text-yellow-600 w-8 h-8 mb-2" />
                <p className="text-xl font-bold">₹8,000</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
            </div>
          </div>

          {/* Profile Completion */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold mb-4">Profile Completion</h2>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full w-[75%]"></div>
            </div>
            <p className="mt-2 text-sm text-gray-600">Your profile is 75% complete</p>
          </div>

          {/* Active Projects */}
          <div className="bg-white p-6 rounded-2xl shadow-md col-span-1 lg:col-span-2 flex flex-row items-between">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Briefcase className="w-5 h-5 mr-2 text-gray-700" /> Active Projects
            </h2>
            <ul className="space-y-3">
              <li className="p-4 border rounded-xl flex justify-between items-center">
                <div>
                  <p className="font-medium">E-commerce Website</p>
                  <p className="text-sm text-gray-500">Due: 20 Sept 2025</p>
                </div>
                <span className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                  In Progress
                </span>
              </li>
              <li className="p-4 border rounded-xl flex justify-between items-center">
                <div>
                  <p className="font-medium">Portfolio Redesign</p>
                  <p className="text-sm text-gray-500">Due: 25 Sept 2025</p>
                </div>
                <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                  Completed
                </span>
              </li>
            </ul>
          </div>

          {/* Proposals */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold mb-4">Proposals</h2>
            <div className="space-y-2">
              <p className="flex justify-between text-sm">
                <span>Submitted:</span> <span className="font-semibold">12</span>
              </p>
              <p className="flex justify-between text-sm">
                <span>Accepted:</span> <span className="font-semibold">4</span>
              </p>
              <p className="flex justify-between text-sm">
                <span>Rejected:</span> <span className="font-semibold">8</span>
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-2xl shadow-md col-span-1 lg:col-span-3 relative bottum-20em">
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">
                Create Proposal
              </button>
              <button className="px-6 py-2 bg-green-600 text-white rounded-xl shadow hover:bg-green-700">
                Withdraw Funds
              </button>
              <button className="px-6 py-2 bg-gray-600 text-white rounded-xl shadow hover:bg-gray-700">
                Update Availability
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
