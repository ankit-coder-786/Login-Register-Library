import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Login from './pages/login';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Signup from './pages/signup';
import { LOGIN_ROUTE, SIGNUP_ROUTE } from './constants';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Login />} path={LOGIN_ROUTE} />
          <Route element={<Signup />} path={SIGNUP_ROUTE} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
