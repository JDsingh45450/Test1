import { Component, ErrorInfo, ReactNode } from 'react';
import { PandaMascot } from './mascots/PandaMascot';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    let readable = error.message || 'Something unexpected went wrong.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string; path?: string };
      if (parsed && parsed.error) {
        readable = `${parsed.error}${parsed.path ? ` (${parsed.operationType ?? 'op'} ${parsed.path})` : ''}`;
      }
    } catch {
      // Keep original message
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="brutal-canvas min-h-screen w-full px-4 py-10 flex items-center justify-center">
          <div className="brutal-card bg-white max-w-[460px] w-full overflow-hidden">
            <div className="h-4 w-full brutal-stripes-cerulean border-b-[4px] border-[#181615]" />
            <div className="p-6 flex flex-col items-center gap-4 text-center">
              <PandaMascot size="sm" mood="thinking" />
              <h1 className="font-display font-extrabold text-[26px] text-[#181615] m-0">
                Oops, Panda tripped!
              </h1>
              <p className="font-sans text-[15px] font-bold text-[#4A443F] m-0 break-words">
                {this.state.message}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="brutal-btn brutal-focus min-h-[52px] px-7 bg-[#C85A32] font-display font-extrabold text-[18px] text-[#FFFCF7] cursor-pointer"
              >
                Reload app
              </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
