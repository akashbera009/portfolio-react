// Router shell. / → V1Root (live site), /v2 → V2Root (frozen redesign),
// /v3 → V3Root (current rebuild).
// Every root is lazy-loaded, so visitors only download the version they open.

import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoadingScreen from './shared/components/LoadingScreen/LoadingScreen';
import './App.css';

const V1Root = lazy(() => import('./v1/V1Root'));
const V2Root = lazy(() => import('./v2/V2Root'));
const V3Root = lazy(() => import('./v3/V3Root'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingScreen onComplete={() => {}} />}>
        <Routes>
          <Route path="/" element={<V1Root />} />
          <Route path="/v2" element={<V2Root />} />
          <Route
            path="/v3"
            element={
              <Suspense fallback={<div style={{ minHeight: '100vh', background: '#1b1b1d' }} />}>
                <V3Root />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
