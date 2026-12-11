import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Unexpected error',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="ambient-glass-bg flex min-h-dvh items-center justify-center p-6">
          <div className="glass-surface max-w-md rounded-3xl p-6 text-center space-y-4">
            <h1 className="text-lg font-bold text-stone-900 dark:text-stone-50">
              Something went wrong
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] rounded-2xl bg-stone-900 px-5 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
