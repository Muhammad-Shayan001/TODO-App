"use client";

import { Check, Trash2, Clock } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Simple utility for Tailwind classes
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface TodoItemProps {
    todo: {
        _id: string;
        title: string;
        completed: boolean;
        createdAt: string;
    };
    onToggle: () => void;
    onDelete: () => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
    const date = new Date(todo.createdAt);
    const formattedDate = new Intl.DateTimeFormat('en-US', {
        month: 'short', day: 'numeric',
        hour: 'numeric', minute: '2-digit'
    }).format(date);

    return (
        <div className={cn(
            "group flex items-center gap-4 p-4 rounded-xl border transition-all duration-300",
            todo.completed
                ? "bg-slate-900/40 border-slate-800/50"
                : "glass-panel hover:border-indigo-500/30 hover:shadow-indigo-500/10 hover:-translate-y-0.5"
        )}>
            <button
                onClick={onToggle}
                className={cn(
                    "shrink-0 flex items-center justify-center w-6 h-6 rounded-md border-2 transition-colors",
                    todo.completed
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : "border-slate-600 hover:border-indigo-400 transparent text-transparent"
                )}
            >
                <Check strokeWidth={3} className="w-4 h-4" />
            </button>

            <div className="flex-1 min-w-0">
                <p className={cn(
                    "text-lg font-medium truncate transition-all",
                    todo.completed ? "text-slate-500 line-through" : "text-slate-100"
                )}>
                    {todo.title}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                    <Clock className="w-3 h-3" />
                    <span>{formattedDate}</span>
                </div>
            </div>

            <button
                onClick={onDelete}
                className="shrink-0 p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
                aria-label="Delete todo"
            >
                <Trash2 className="w-5 h-5" />
            </button>
        </div>
    );
}
