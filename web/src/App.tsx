import { useState } from 'react'
import { useTasks, useTaskStats } from './hooks/useTasks'
import TaskList from './components/task/TaskList'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react'

function App() {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<{
    completed?: boolean
    priority?: string
    tags?: string[]
  }>({})

  const { data: tasks, isLoading } = useTasks({ ...filters, search })
  const { data: stats } = useTaskStats()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header search={search} onSearchChange={setSearch} />
      
      <div className="flex">
        <Sidebar 
          filters={filters} 
          onFiltersChange={setFilters}
          stats={stats}
        />
        
        <main className="flex-1 p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <StatCard 
              icon={<CheckCircle2 className="h-5 w-5 text-green-500" />}
              label="Completed"
              value={stats?.completed || 0}
              total={stats?.total || 0}
            />
            <StatCard 
              icon={<Clock className="h-5 w-5 text-blue-500" />}
              label="Active"
              value={(stats?.total || 0) - (stats?.completed || 0)}
            />
            <StatCard 
              icon={<AlertCircle className="h-5 w-5 text-red-500" />}
              label="Overdue"
              value={stats?.overdue || 0}
            />
            <StatCard 
              icon={<Clock className="h-5 w-5 text-yellow-500" />}
              label="Due Today"
              value={stats?.dueToday || 0}
            />
          </div>

          {/* Task List */}
          {isLoading ? (
            <div className="text-center py-12 text-gray-500">
              Loading tasks...
            </div>
          ) : (
            <TaskList tasks={tasks || []} />
          )}
        </main>
      </div>
    </div>
  )
}

function StatCard({ 
  icon, 
  label, 
  value, 
  total 
}: { 
  icon: React.ReactNode
  label: string
  value: number
  total?: number
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
            {value}
            {total !== undefined && (
              <span className="text-sm text-gray-400 ml-1">/ {total}</span>
            )}
          </p>
        </div>
        <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
          {icon}
        </div>
      </div>
    </div>
  )
}

export default App
