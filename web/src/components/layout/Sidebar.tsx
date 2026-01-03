import { Filter, Tag, Flag } from 'lucide-react'
import type { TaskStats } from '@shared/types'

interface SidebarProps {
  filters: {
    completed?: boolean
    priority?: string
    tags?: string[]
  }
  onFiltersChange: (filters: any) => void
  stats?: TaskStats
}

export default function Sidebar({ filters, onFiltersChange, stats }: SidebarProps) {
  return (
    <aside className="w-64 bg-white dark:bg-gray-800 shadow-sm min-h-screen p-6">
      <div className="space-y-6">
        {/* Filter Section */}
        <div>
          <h2 className="flex items-center space-x-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </h2>
          
          <div className="space-y-2">
            <button
              onClick={() => onFiltersChange({})}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                !filters.completed && !filters.priority
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              All Tasks
            </button>
            
            <button
              onClick={() => onFiltersChange({ completed: false })}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                filters.completed === false
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Active Tasks
            </button>
            
            <button
              onClick={() => onFiltersChange({ completed: true })}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                filters.completed === true
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Completed
            </button>
          </div>
        </div>

        {/* Priority Filter */}
        <div>
          <h2 className="flex items-center space-x-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            <Flag className="h-4 w-4" />
            <span>Priority</span>
          </h2>
          
          <div className="space-y-2">
            <button
              onClick={() => onFiltersChange({ ...filters, priority: 'high' })}
              className={`w-full text-left px-3 py-2 rounded-lg transition flex items-center justify-between ${
                filters.priority === 'high'
                  ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span>High</span>
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            <button
              onClick={() => onFiltersChange({ ...filters, priority: 'medium' })}
              className={`w-full text-left px-3 py-2 rounded-lg transition flex items-center justify-between ${
                filters.priority === 'medium'
                  ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span>Medium</span>
              <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
            </button>
            
            <button
              onClick={() => onFiltersChange({ ...filters, priority: 'low' })}
              className={`w-full text-left px-3 py-2 rounded-lg transition flex items-center justify-between ${
                filters.priority === 'low'
                  ? 'bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span>Low</span>
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        {stats && (
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Quick Stats
            </h2>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>Total</span>
                <span className="font-medium">{stats.total}</span>
              </div>
              <div className="flex justify-between">
                <span>Completed</span>
                <span className="font-medium text-green-600">{stats.completed}</span>
              </div>
              <div className="flex justify-between">
                <span>Due This Week</span>
                <span className="font-medium text-blue-600">{stats.dueThisWeek}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
