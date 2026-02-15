import TodoApp from '@/components/TodoApp';

export default function Home() {
  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-3xl mx-auto space-y-8">
        <header className="text-center space-y-4 pt-12">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            Task Master
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto font-medium">
            Manage your daily tasks with a beautiful, seamless, and performant experience.
          </p>
        </header>

        <TodoApp />
      </div>
    </main>
  );
}
