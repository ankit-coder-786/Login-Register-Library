import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Login from './pages/login';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Signup from './pages/signup';

const queryClient = new QueryClient();

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Login />} path='/login' />
          <Route element={<Signup />} path='/signup' />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
