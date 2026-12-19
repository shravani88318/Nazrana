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
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendlyDetail = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          friendlyDetail = `${parsed.error} (${parsed.operationType} on ${parsed.path || 'record'})`;
        }
      } catch {
        // plain text error
      }

      return (
        <div className="min-h-screen bg-[#F8F3EC] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E9DCCB] rounded-xl p-8 text-center">
            <p className="font-display text-xl tracking-[0.2em] uppercase text-[#403027]">
              NAZRANA
            </p>
            <p className="font-display italic text-xs text-[#755B49] mt-1 mb-4">
              A Feeling, Beautifully Wrapped.
            </p>
            <h2 className="font-display text-3xl text-[#403027] mb-3">
              Something needs your attention
            </h2>
            <p className="text-sm text-[#755B49] mb-6 leading-relaxed break-words">
              {friendlyDetail}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.reload();
              }}
              className="px-6 py-2.5 bg-[#403027] text-[#F8F3EC] text-sm font-medium rounded-lg hover:bg-[#5A4437] transition-colors"
            >
              Reload Boutique
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
