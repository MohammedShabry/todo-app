"use client"
import { useEffect, useState } from "react"
import axios from "axios"

const API_BASE = "http://localhost:5000/tasks"

export default function TaskManager() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
  })

  const fetchTasks = async () => {
    setLoading(true)
    try {
      const response = await axios.get(API_BASE)
      setTasks(response.data)
    } catch (error) {
      console.error("Error fetching tasks", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewTask((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleAddTask = async () => {
    if (!newTask.title.trim() || !newTask.description.trim()) return
    try {
      await axios.post(API_BASE, newTask)
      setNewTask({ title: "", description: "" })
      fetchTasks()
    } catch (error) {
      console.error("Error adding task", error)
    }
  }

  const handleMarkDone = async (taskId) => {
    try {
      await axios.put(`${API_BASE}/${taskId}/complete`)
      fetchTasks()
    } catch (error) {
      console.error("Error marking task as done", error)
    }
  }

  const displayTasks = tasks.slice(0, 5)

  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center p-4 md:p-0 md:m-0">
      <div className="w-full md:w-screen md:h-screen md:max-w-none bg-gray-50 rounded-2xl md:rounded-none flex flex-col md:flex-row shadow-2xl md:shadow-none overflow-hidden">
        {/* Left Panel */}
        <div className="w-full md:w-1/2 border-b-[5px] md:border-b-0 relative px-6 sm:px-12 md:px-40 py-12 md:py-14 flex flex-col bg-gray-50">
          {/* Vertical Line */}
          <div className="hidden md:block absolute right-0 top-12 bottom-12 w-[5px] bg-gray-200"></div>
          <h2 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-gray-800">Add a Task</h2>

          <div className="mb-4 md:mb-6">
            <input
              name="title"
              value={newTask.title}
              onChange={handleInputChange}
              type="text"
              placeholder="Title"
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-black  text-sm md:text-base"
            />
          </div>

          <div className="mb-6 md:mb-8">
            <textarea
              name="description"
              value={newTask.description}
              onChange={handleInputChange}
              placeholder="Description"
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg shadow-inner resize-none h-24 md:h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-black text-sm md:text-base flex items-center"
              style={{ paddingTop: '2.5rem' }}
            />
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleAddTask}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 md:py-3 px-8 md:px-14 rounded-lg transition-transform duration-200 shadow-lg hover:shadow-xl hover:-translate-y-1 text-sm md:text-base"
            >
              Add
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-full md:w-1/2 px-6 sm:px-8 md:px-24 py-8 md:py-12 flex flex-col bg-gray-50 shadow-inner">
          <div className="space-y-2 md:space-y-5 flex-1 flex flex-col">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">Loading tasks...</p>
              </div>
            ) : displayTasks.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">No tasks found</p>
              </div>
            ) : (
              displayTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-gray-300 px-4 md:px-6 py-4 md:py-6 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shadow-lg hover:shadow-2xl transform transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex-1 pr-0 sm:pr-4">
                    <h3 className="font-bold text-gray-900 text-sm md:text-xl mb-1 md:mb-2 break-words">{task.title}</h3>
                    <p className="text-xs md:text-sm text-gray-700 leading-snug break-words">{task.description}</p>
                  </div>
                  <button
                    onClick={() => handleMarkDone(task.id)}
                    className="border border-black text-gray-700 text-xs md:text-sm font-medium px-6 md:px-10 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex-shrink-0 w-full sm:w-auto shadow-md hover:shadow-lg"
                  >
                    Done
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
