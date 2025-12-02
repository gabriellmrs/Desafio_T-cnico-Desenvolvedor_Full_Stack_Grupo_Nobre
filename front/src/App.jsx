import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Usuario from "./pages/Usuario";
import Tarefa from "./pages/Tarefa";

export default function App() {
    return (
        <>
            <Navbar />

            <div className="container mt-4">
                <Routes>
                    <Route path="/usuario" element={<Usuario />} />
                    <Route path="/tarefa" element={<Tarefa />} />
                    <Route path="/" element={<h1>Bem-vindo ao Sistema</h1>} />
                </Routes>
            </div>
        </>
    );
}
