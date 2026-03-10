import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Header } from '@/components/Header'
import { Home } from '@/pages/Home'
import { Products } from '@/pages/Products'
import { Groups } from '@/pages/Groups'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/groups" element={<Groups />} />
      </Routes>
    </Router>
  )
}

export default App
