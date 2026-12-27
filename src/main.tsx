import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

const App = React.lazy(() => import('./App.tsx'));
const AdminPortal = React.lazy(() => import('./components/AdminPortal'));

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<React.PropsWithChildren<{ name?: string }>, ErrorBoundaryState> {
  constructor(props: React.PropsWithChildren<{ name?: string }>) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Captured by Root ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            backgroundColor: '#FFF9F4',
            color: '#34232F',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: '#702D58',
              color: '#F8F1E9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem',
              fontWeight: 'bold',
              fontSize: '20px',
            }}
          >
            A
          </div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: '#702D58', fontFamily: 'serif' }}>
            We encountered a hiccup.
          </h1>
          <p
            style={{
              maxWidth: '480px',
              fontSize: '0.9rem',
              color: '#76636D',
              marginBottom: '1.5rem',
              lineHeight: 1.5,
            }}
          >
            {this.state.error?.message || 'An unexpected rendering issue occurred.'}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.href = '/admin';
              }}
              style={{
                padding: '0.65rem 1.4rem',
                backgroundColor: '#702D58',
                color: '#fff',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.85rem',
              }}
            >
              Open Studio Admin
            </button>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.href = '/';
              }}
              style={{
                padding: '0.65rem 1.4rem',
                backgroundColor: '#fff',
                color: '#34232F',
                borderRadius: '9999px',
                border: '1px solid #702D58',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.85rem',
              }}
            >
              Return to Storefront
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

function RootRouter() {
  const [locationState, setLocationState] = React.useState(() => ({
    pathname: typeof window !== 'undefined' ? window.location.pathname : '/',
    hash: typeof window !== 'undefined' ? window.location.hash : '',
  }));

  React.useEffect(() => {
    const handleLocationChange = () => {
      setLocationState({
        pathname: window.location.pathname,
        hash: window.location.hash,
      });
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const isAdminRoute =
    locationState.pathname.startsWith('/admin') ||
    locationState.hash.startsWith('#/admin') ||
    locationState.hash.startsWith('#admin');

  if (isAdminRoute) {
    return (
      <ErrorBoundary name="AdminPortal">
        <React.Suspense
          fallback={
            <main className="min-h-screen grid place-items-center bg-[#F8F4EA] text-[#6D2E58]">
              <span className="font-serif text-xl">Loading Studio Admin…</span>
            </main>
          }
        >
          <AdminPortal key="amora-admin-portal" />
        </React.Suspense>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary name="StorefrontApp">
      <React.Suspense
        fallback={
          <main className="min-h-screen grid place-items-center bg-[#F8F4EA] text-[#6D2E58]">
            <span className="font-serif text-xl">Preparing Amora.co…</span>
          </main>
        }
      >
        <App key="amora-storefront-app" />
      </React.Suspense>
    </ErrorBoundary>
  );
}

createRoot(document.getElementById('root')!).render(<RootRouter />);
