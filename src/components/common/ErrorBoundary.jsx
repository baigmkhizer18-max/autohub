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
        <div className="min-h-screen flex items-center justify-center bg-[#E6E0D5] px-4">
          <div className="max-w-md w-full rounded-2xl bg-white border border-[#D5CEC0] p-8 text-center space-y-4 shadow-sm">
            <h1 className="font-heading font-extrabold text-2xl text-[#202020]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#5E5950]">
              {this.state.error?.message || 'An unexpected error occurred while loading this page.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] cursor-pointer"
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
