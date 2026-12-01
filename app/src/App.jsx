import { Routes, Route } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'

// One page per address:
//   /          the todo list
//   /signin    sign in
//   /signup    create an account
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<TodosPage />} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
    </Routes>
  )
}
