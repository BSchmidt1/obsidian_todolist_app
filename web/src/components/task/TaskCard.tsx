import { useState } from 'react'
import { CheckCircle2, Circle, Clock, Calendar, Flag, Sparkles, FileText, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import type { Task } from '@shared/types'
import { useCompleteTask, useDeleteTask } from '@/hooks/useTasks'

interface TaskCardProps {
  task: Task
}

export default function TaskCard({ task }: TaskCardProps) {
  const [showPreview, setShowPreview] = useState<string | null>(null)
  const completeTask = useCompleteTask()
  const deleteTask = useDeleteTask()

  const isOverdue = task.deadline && new Date(task.deadline) < new Date() && !task.completed
  const isDueToday = task.deadline && format(new Date(task.deadline), 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')

  const handleToggleComplete = () => {
    completeTask.mutate(task.id)
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask.mutate(task.id)
    }
  }

  const priorityColors = {
    high: 'border-l-red-500 bg-red-50/50 dark:bg-red-900/10',
    medium: 'border-l-yellow-500 bg-yellow-50/50 dark:bg-yellow-900/10',
    low: 'border-l-gray-500 bg-gray-50/50 dark:bg-gray-800/50',
  }

  const priorityBadgeColors = {
    high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    low: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  }

  return (
    <div
      className={`
        bg-white dark:bg-gray-800 rounded-lg shadow-sm border-l-4 p-4 
        transition hover:shadow-md
        ${task.priority ? priorityColors[task.priority] : 'border-l-transparent'}
        ${task.completed ? 'opacity-60' : ''}
      `}
    >
      <div className="flex items-start space-x-3">
        {/* Checkbox */}
        <button
          onClick={handleToggleComplete}
          className="mt-1 flex-shrink-0 transition hover:scale-110"
          disabled={completeTask.isPending}
        >
          {task.completed ? (
            <CheckCircle2 className="h-6 w-6 text-green-500" />
          ) : (
            <Circle className="h-6 w-6 text-gray-400 hover:text-blue-500" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          <h3
            className={`text-lg font-medium ${
              task.completed
                ? 'line-through text-gray-500 dark:text-gray-400'
                : 'text-gray-900 dark:text-white'
            }`}
          >
            {task.title}
          </h3>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {/* Priority Badge */}
            {task.priority && (
              <span
                className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                  priorityBadgeColors[task.priority]
                }`}
              >
                <Flag className="h-3 w-3" />
                <span>{task.priority}</span>
              </span>
            )}

            {/* Time Estimate */}
            {task.estimate && (
              <span className="inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                <Clock className="h-3 w-3" />
                <span>{task.estimate}</span>
              </span>
            )}

            {/* Deadline */}
            {task.deadline && (
              <span
                className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                  isOverdue
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                    : isDueToday
                    ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                }`}
              >
                <Calendar className="h-3 w-3" />
                <span>{format(new Date(task.deadline), 'MMM dd')}</span>
              </span>
            )}

            {/* Tags */}
            {task.tags?.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* AI Help */}
          {task.aiHelp && task.aiHelp.trim() !== '' && (
            <div className="mt-3 p-3 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg border border-purple-100 dark:border-purple-800">
              <div className="flex items-start space-x-2">
                <Sparkles className="h-4 w-4 text-purple-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <span className="font-medium text-purple-700 dark:text-purple-300">AI Assist:</span>{' '}
                  {task.aiHelp}
                </p>
              </div>
            </div>
          )}

          {/* Linked Files */}
          {task.linkedFiles && task.linkedFiles.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {task.linkedFiles.map((file) => (
                <button
                  key={file}
                  onMouseEnter={() => setShowPreview(file)}
                  onMouseLeave={() => setShowPreview(null)}
                  className="inline-flex items-center space-x-1 px-2 py-1 text-xs text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-800 transition"
                >
                  <FileText className="h-3 w-3" />
                  <span>[[{file}]]</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Delete Button */}
        <button
          onClick={handleDelete}
          disabled={deleteTask.isPending}
          className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition"
          aria-label="Delete task"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
