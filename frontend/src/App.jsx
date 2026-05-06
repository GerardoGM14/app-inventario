import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout.jsx';
import { Home } from './pages/Home.jsx';
import { Productos } from './pages/Productos.jsx';
import { ProductDetail } from './pages/ProductDetail.jsx';
import { Categorias } from './pages/Categorias.jsx';
import { Pedidos } from './pages/Pedidos.jsx';
import { Admin } from './pages/Admin.jsx';
import { NotFound } from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="productos" element={<Productos />} />
        <Route path="productos/:id" element={<ProductDetail />} />
        <Route path="categorias" element={<Categorias />} />
        <Route path="pedidos" element={<Pedidos />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
