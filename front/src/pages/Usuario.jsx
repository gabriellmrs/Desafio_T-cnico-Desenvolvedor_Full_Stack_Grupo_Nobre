import React, { useState, useEffect } from 'react';

// A URL base do seu servidor backend
const API_BASE_URL = 'http://localhost:8000/usuario'; 

function GerenciamentoUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [novoUsuario, setNovoUsuario] = useState({
        nome: '',
        funcao: 'Desenvolvedor',
        email: '',
        telefone: '',
        dataNascimento: '',
        senha: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Lista de funções conforme definido no seu schema Mongoose
    const funcoes = [
        'Desenvolvedor', 'Designer', 'Gerente',
        'Administrador', 'Qualidade de Software', 'Analista'
    ];

    // --- Funções de Requisição usando fetch ---

    /**
     * GET: Busca a lista de usuários
     */
    const buscarUsuarios = async () => {
        setLoading(true);
        setError(null);
        try {
            // Requisição GET
            const response = await fetch(API_BASE_URL);
            
            // Verifica se a resposta foi bem-sucedida (status 200-299)
            if (!response.ok) {
                throw new Error(`Erro HTTP! Status: ${response.status}`);
            }

            const data = await response.json();
            setUsuarios(data);
        } catch (err) {
            setError('Erro ao buscar usuários. Verifique se o backend está rodando na porta 8000.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    /**
     * POST: Adiciona um novo usuário
     */
    const adicionarUsuario = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            // Requisição POST
            const response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                // Converte o objeto JavaScript para uma string JSON
                body: JSON.stringify(novoUsuario), 
            });

            if (!response.ok) {
                // Tenta ler o erro do corpo da resposta, se houver
                const errorData = await response.json(); 
                throw new Error(errorData.message || `Erro HTTP! Status: ${response.status}`);
            }

            const novoMembro = await response.json();
            
            // Atualiza a lista e limpa o formulário
            setUsuarios(prevUsuarios => [...prevUsuarios, novoMembro]); 
            setNovoUsuario({
                nome: '',
                funcao: 'Desenvolvedor', 
                email: '',
                telefone: '',
                dataNascimento: '',
                senha: '',
            });
            alert(`Usuário ${novoMembro.nome} adicionado com sucesso!`);
        } catch (err) {
            setError(`Erro ao criar usuário: ${err.message}. Verifique os dados.`);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    /**
     * DELETE: Deleta (soft delete: isDelete=true) um usuário
     */
    const deletarUsuario = async (id) => {
        if (!window.confirm("Tem certeza que deseja desativar este usuário?")) return;
        
        setLoading(true);
        setError(null);
        try {
            // Requisição DELETE
            const response = await fetch(`${API_BASE_URL}/${id}`, {
                method: 'DELETE',
            });
            
            if (!response.ok) {
                throw new Error(`Erro HTTP! Status: ${response.status}`);
            }
            
            // Se o backend retornou sucesso (status 200), refaz a busca para atualizar a lista
            await buscarUsuarios(); 
            alert('Membro Deletado com Sucesso!');

        } catch (err) {
            setError(`Erro ao deletar usuário: ${err.message}`);
            console.error(err);
        } finally {
             setLoading(false);
        }
    };

    // Executa a busca de usuários uma vez ao carregar o componente
    useEffect(() => {
        buscarUsuarios();
    }, []); 

    // --- Manipuladores de Estado ---
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNovoUsuario(prev => ({ ...prev, [name]: value }));
    };

    // --- Renderização (HTML/JSX) ---
    return (
        <div className="container mt-4">
            <h1 className="mb-4">Gerenciamento de Usuários</h1>

            {/* Exibição de Erros e Loading */}
            {loading && <div className="alert alert-info">Carregando...</div>}
            {error && <div className="alert alert-danger">{error}</div>}

            <hr/>

            {/* Formulário de Cadastro de Usuário (POST) */}
            <div className="card mb-5">
                <div className="card-header">
                    <h2>Cadastrar Novo Membro</h2>
                </div>
                <div className="card-body">
                    <form onSubmit={adicionarUsuario}>
                        <div className="row g-3">
                            {/* Nome */}
                            <div className="col-md-6">
                                <label className="form-label">Nome</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    name="nome" 
                                    value={novoUsuario.nome} 
                                    onChange={handleInputChange} 
                                    required 
                                />
                            </div>
                            {/* Função */}
                            <div className="col-md-6">
                                <label className="form-label">Função</label>
                                <select 
                                    className="form-select" 
                                    name="funcao" 
                                    value={novoUsuario.funcao} 
                                    onChange={handleInputChange} 
                                    required
                                >
                                    {funcoes.map(f => (
                                        <option key={f} value={f}>{f}</option>
                                    ))}
                                </select>
                            </div>
                            {/* Email */}
                            <div className="col-md-6">
                                <label className="form-label">Email</label>
                                <input 
                                    type="email" 
                                    className="form-control" 
                                    name="email" 
                                    value={novoUsuario.email} 
                                    onChange={handleInputChange} 
                                    required 
                                />
                            </div>
                            {/* Telefone */}
                            <div className="col-md-6">
                                <label className="form-label">Telefone</label>
                                <input 
                                    type="number" 
                                    className="form-control" 
                                    name="telefone" 
                                    value={novoUsuario.telefone} 
                                    onChange={handleInputChange} 
                                    required 
                                />
                            </div>
                            {/* Data de Nascimento */}
                            <div className="col-md-6">
                                <label className="form-label">Data de Nascimento</label>
                                <input 
                                    type="date" 
                                    className="form-control" 
                                    name="dataNascimento" 
                                    value={novoUsuario.dataNascimento} 
                                    onChange={handleInputChange} 
                                    required 
                                />
                            </div>
                            {/* Senha */}
                            <div className="col-md-6">
                                <label className="form-label">Senha</label>
                                <input 
                                    type="password" 
                                    className="form-control" 
                                    name="senha" 
                                    value={novoUsuario.senha} 
                                    onChange={handleInputChange} 
                                    required 
                                />
                            </div>
                            {/* Botão de Envio */}
                            <div className="col-12">
                                <button type="submit" className="btn btn-primary" disabled={loading}>
                                    {loading ? 'Cadastrando...' : 'Cadastrar Membro'}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            {/* Tabela de Usuários (GET) */}
            <h2 className="mb-3">Equipe Atual</h2>
            {usuarios.length > 0 ? (
                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>Função</th>
                            <th>Permissão</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map(usuario => (
                            <tr key={usuario._id}>
                                <td>{usuario.nome}</td>
                                <td>{usuario.email}</td>
                                <td>{usuario.funcao}</td>
                                <td>{usuario.permissoes}</td>
                                <td>
                                    <button 
                                        className="btn btn-sm btn-warning me-2"
                                        // TODO: Implementar a lógica de PUT/edição
                                        disabled={loading}
                                    >
                                        Editar
                                    </button>
                                    <button 
                                        className="btn btn-sm btn-danger"
                                        onClick={() => deletarUsuario(usuario._id)}
                                        disabled={loading}
                                    >
                                        Deletar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                !loading && <p>Nenhum usuário encontrado (ou verifique a conexão com o backend).</p>
            )}
        </div>
    );
}

export default GerenciamentoUsuarios;