import React, { useState, Component, ErrorInfo, ReactNode } from 'react';
import { lessons, exercises } from './data';
import LessonView from './components/LessonView';
import ExerciseView from './components/ExerciseView';
import { Menu, X, GraduationCap, ChevronRight, Layout, AlertTriangle } from 'lucide-react';

// Error Boundary to catch crashes and avoid white screen
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-red-50 p-4">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-md text-center border border-red-100">
            <AlertTriangle className="mx-auto text-red-500 mb-4" size={48} />
            <h1 className="text-xl font-bold text-slate-800 mb-2">Something went wrong</h1>
            <p className="text-slate-600 mb-4">The application encountered an error.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
            >
              Reload App
            </button>
            {this.state.error && (
              <pre className="mt-4 p-2 bg-slate-100 rounded text-xs text-left overflow-auto max-h-32 text-slate-500">
                {this.state.error.toString()}
              </pre>
            )}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Use a simple union type for routing state
type ViewState = { type: 'lesson'; id: string } | { type: 'exercises' };

const MainApp: React.FC = () => {
  // Determine initial state safely
  const initialLessonId = lessons.length > 0 ? lessons[0].id : '';
  const [currentView, setCurrentView] = useState<ViewState>(
    initialLessonId ? { type: 'lesson', id: initialLessonId } : { type: 'exercises' }
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeLesson = currentView.type === 'lesson' 
    ? lessons.find(l => l.id === currentView.id) 
    : null;

  const navigateToLesson = (id: string) => {
    setCurrentView({ type: 'lesson', id });
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToExercises = () => {
    setCurrentView({ type: 'exercises' });
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f8fafc]">
      {/* Mobile Header */}
      <header className="md:hidden bg-indigo-700 text-white p-4 flex justify-between items-center sticky top-0 z-20 shadow-md">
        <div className="flex items-center gap-2 font-bold text-lg">
          <GraduationCap />
          <span>English Pack 4</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:sticky top-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-10 transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 border-b border-slate-100 hidden md:flex items-center gap-2 text-indigo-700">
           <GraduationCap size={28} />
           <h1 className="font-bold text-xl tracking-tight">English Pack 4</h1>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-2 mt-2">Lessons</div>
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => navigateToLesson(lesson.id)}
              className={`w-full text-left p-3 rounded-lg flex items-center justify-between group transition-all ${
                currentView.type === 'lesson' && currentView.id === lesson.id
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex flex-col">
                <span className="font-semibold text-sm">{lesson.title}</span>
                <span className="text-xs opacity-80 truncate w-32">{lesson.subTitle}</span>
              </div>
              {currentView.type === 'lesson' && currentView.id === lesson.id && (
                <ChevronRight size={16} className="text-indigo-500" />
              )}
            </button>
          ))}

          <div className="my-4 border-t border-slate-100"></div>

          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-2">Practice</div>
          <button
             onClick={navigateToExercises}
             className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-all ${
                currentView.type === 'exercises'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
             }`}
          >
            <Layout size={18} />
            <span className="font-semibold">Exercises</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">Lessons 16-20</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-x-hidden min-h-[calc(100vh-64px)] md:min-h-screen">
        {currentView.type === 'lesson' && activeLesson ? (
          <LessonView lesson={activeLesson} />
        ) : currentView.type === 'exercises' ? (
          <ExerciseView exercises={exercises} />
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            Select a lesson to begin
          </div>
        )}
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-0 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
};

export default App;