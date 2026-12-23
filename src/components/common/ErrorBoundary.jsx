import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F4F7FA] dark:bg-[#07111F] p-6">
          <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC]/60 dark:border-white/10 p-8 text-center shadow-xl">
            <h1 className="text-2xl font-bold text-[#0B2545] dark:text-[#F4F7FA] mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mb-6">
              {this.state.error?.message || 'An unexpected error occurred.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-[#0B2545] text-white font-semibold hover:bg-[#163B6B] transition"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
