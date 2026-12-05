import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Carreira from './pages/Carreira';
import Projetos from './pages/Projetos';
import Skills from './pages/Skills';
import Certificados from './pages/Certificados';
import Contato from './pages/Contato';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="carreira" element={<Carreira />} />
        <Route path="projetos" element={<Projetos />} />
        <Route path="skills" element={<Skills />} />
        <Route path="certificados" element={<Certificados />} />
        <Route path="contato" element={<Contato />} />
        {/* qualquer endereço desconhecido volta para o início */}
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
