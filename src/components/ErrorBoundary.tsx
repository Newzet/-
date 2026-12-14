import React from 'react';

interface ErrorBoundaryProps {
  title: string;
  retryLabel: string;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unknown error',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('Application boundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#F8F9F7] dark:bg-[#0A110E] text-[#111C18] dark:text-[#EDF3F0]">
          <div className="max-w-md w-full rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-8 text-center">
            <h2 className="text-xl font-bold mb-2">{this.props.title}</h2>
            <p className="text-sm text-[#52655E] dark:text-[#98ADA5] mb-6 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.reload();
              }}
              className="px-5 py-2.5 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {this.props.retryLabel}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
