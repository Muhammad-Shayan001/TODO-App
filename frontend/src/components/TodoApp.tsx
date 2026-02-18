"use client";
//! TODO APP
import { useState, useEffect } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import TodoItem from './TodoItem';

interface Todo {
    _id: string;
    title: string;
    completed: boolean;
    createdAt: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/todos';

export default function TodoApp() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [newTodo, setNewTodo] = useState('');
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            const res = await fetch(API_URL);
            if (!res.ok) throw new Error('Failed to fetch');
            const data = await res.json();
            setTodos(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTodo = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTodo.trim()) return;

        setIsAdding(true);
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: newTodo }),
            });
            if (!res.ok) throw new Error('Failed to create');
            const todo = await res.json();
            setTodos([todo, ...todos]);
            setNewTodo('');
        } catch (err) {
            console.error(err);
        } finally {
            setIsAdding(false);
        }
    };

    const handleToggleTodo = async (id: string, completed: boolean) => {
        // Optimistic UI update
        setTodos(todos.map(t => t._id === id ? { ...t, completed: !completed } : t));

        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ completed: !completed }),
            });
        } catch (err) {
            // Revert if failed
            setTodos(todos.map(t => t._id === id ? { ...t, completed } : t));
            console.error(err);
        }
    };

    const handleDeleteTodo = async (id: string) => {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            setTodos(todos.filter(t => t._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-6">
            <form onSubmit={handleAddTodo} className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-500 group-focus-within:opacity-100"></div>
                <div className="glass-panel relative flex items-center p-2 rounded-xl bg-slate-900/80">
                    <input
                        type="text"
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                        placeholder="What needs to be done?"
                        className="flex-1 bg-transparent border-0 px-4 py-3 text-lg focus:ring-0 text-slate-100 placeholder:text-slate-500 outline-none"
                        disabled={isAdding}
                    />
                    <button
                        type="submit"
                        disabled={isAdding || !newTodo.trim()}
                        className="ml-2 bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white p-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[3rem]"
                    >
                        {isAdding ? <Loader2 className="w-6 h-6 animate-spin" /> : <Plus className="w-6 h-6" />}
                    </button>
                </div>
            </form>

            <div className="space-y-4">
                {loading ? (
                    <div className="flex justify-center py-12">
                        <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
                    </div>
                ) : todos.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 bg-slate-900/30 rounded-2xl border border-white/5">
                        <p className="text-lg">No tasks yet. Add one above to get started!</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {todos.map(todo => (
                            <TodoItem
                                key={todo._id}
                                todo={todo}
                                onToggle={() => handleToggleTodo(todo._id, todo.completed)}
                                onDelete={() => handleDeleteTodo(todo._id)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
