import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import styles from './App.module.css';

type BackendStatus = 'comprobando' | 'conectado' | 'sin-conexion';

export function App() {
  const [backendStatus, setBackendStatus] = useState<BackendStatus>('comprobando');

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/health', { signal: controller.signal })
      .then((response) => {
        setBackendStatus(response.ok ? 'conectado' : 'sin-conexion');
      })
      .catch(() => setBackendStatus('sin-conexion'));

    return () => controller.abort();
  }, []);

  return (
    <Routes>
      <Route
        path="*"
        element={
          <main className={styles.container}>
            <h1 className={styles.title}>Personal Productivity Manager</h1>
            <p className={styles.subtitle}>
              Proyecto en construcción. La estructura base ya está funcionando.
            </p>
            <p className={styles.status} data-status={backendStatus}>
              Backend: {backendStatus}
            </p>
          </main>
        }
      />
    </Routes>
  );
}
