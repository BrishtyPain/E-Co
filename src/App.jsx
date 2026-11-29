import { Routes, Route, Navigate } from 'react-router-dom'
import EcommerceStore from './EcommerceStore'

function App() {
  return (
    <Routes>
      <Route path="/ecommerce-store" element={<EcommerceStore />} />
      <Route path="*" element={<Navigate to="/ecommerce-store" replace />} />
    </Routes>
  )
}

export default App