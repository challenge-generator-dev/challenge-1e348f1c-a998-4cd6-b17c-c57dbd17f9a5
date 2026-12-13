import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  public state: AppErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Error no controlado en la aplicación de órdenes.', error, {
      componentStack: errorInfo.componentStack,
    });
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="app-error" role="alert">
          <h1>No fue posible mostrar la aplicación</h1>
          <p>
            Ocurrió un error inesperado. Recarga la página para volver a
            intentarlo.
          </p>
          <button type="button" onClick={this.handleReload}>
            Recargar aplicación
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

export function App() {
  return (
    <AppErrorBoundary>
      <RouterProvider
        router={router}
        fallbackElement={
          <main role="status" aria-live="polite">
            Cargando la gestión de órdenes…
          </main>
        }
      />
    </AppErrorBoundary>
  );
}

export default App;