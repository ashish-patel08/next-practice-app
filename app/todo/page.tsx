"use client";
import { useTodoStore } from "@/store/todoStore";
import { useState } from "react";
import { useForm } from "react-hook-form";

type TodoForm = {
  text: string;
};

export default function TodosPage() {
  const { todos, addTodo, toggleTodo, updateTodo, deleteTodo } = useTodoStore();
  const [editingId, setEditingId] = useState<number | null>(null);

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<TodoForm>();

  const onAdd = (data: TodoForm) => {
    if (editingId !== null) {
      updateTodo(editingId, data.text);
      setEditingId(null);
      reset();
    } else {
      addTodo(data.text);
      reset();
    }
  };

  const handleDelete = (id: number) => {
    if (editingId === id) {
      setEditingId(null);
      reset();
    }
    deleteTodo(id);
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-md p-6 rounded-lg space-y-6">
      <h2 className="text-xl font-bold">📝 Todo List (Zustand + RHF)</h2>

      {/* Add Todo Form */}
      <form onSubmit={handleSubmit(onAdd)} className="flex gap-2">
        <input
          {...register("text", { required: "Task is required" })}
          className="border p-2 flex-1 rounded"
          placeholder="Add a new task..."
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editingId !== null ? "Update" : "Add"}
        </button>
      </form>
      {errors.text && (
        <p className="text-red-600 text-sm">{errors.text.message}</p>
      )}

      {/* List Todos */}
      <ul className="space-y-2">
        {todos.length === 0 ? (
          <p className="text-center">No List Added</p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between p-2 border rounded"
            >
              <p>{todo.text}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setValue("text", todo.text);
                    setEditingId(todo.id);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white border rounded-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="px-4 py-2 bg-red-500 text-white border rounded-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </ul>
    </div>
  );
}
