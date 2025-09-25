import { Route, Routes } from 'react-router-dom';
import './App.css'
import Login from './pages/login';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route element={<Login />} path='/' />
      </Routes>
    </QueryClientProvider>
  )
}

export default App
