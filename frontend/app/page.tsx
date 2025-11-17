// app/page.tsx
"use client"; // Obrigatório para usar hooks como useState

import { useState, useEffect, FormEvent } from "react";

// 1. Interface (a "forma" da nossa Nota)
interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

// 2. Componente da Página
export default function Home() {

  // 3. Estados (a "memória" do componente)
  const [notes, setNotes] = useState<Note[]>([]); // Array com todas as notas
  const [title, setTitle] = useState("");         // Texto do input de título
  const [content, setContent] = useState("");     // Texto do input de conteúdo
  const [editingId, setEditingId] = useState<string | null>(null); // Guarda o ID da nota sendo editada
  const [search, setSearch] = useState("");       // Texto do input de busca

  // 4. URL da API (lendo do .env.local, com um fallback)
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001") + "/notes";

  // 5. Função para BUSCAR (READ) as notas
  const fetchNotes = async (currentSearch: string) => {
    let url = API_URL;
    if (currentSearch) {
      url += `?search=${encodeURIComponent(currentSearch)}`;
    }
    try {
      const response = await fetch(url);
      const data: Note[] = await response.json();
      setNotes(data);
    } catch (error) {
      console.error("Erro ao buscar notas:", error);
    }
  };

  // 6. useEffect: Roda a função fetchNotes()
  // Roda uma vez quando a página carrega e toda vez que 'search' mudar
  useEffect(() => {
    fetchNotes(search);
  }, [search]);


  // 7. Função para ENVIAR (CREATE / UPDATE)
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); // Impede o recarregamento da página
    const noteData = { title, content };

    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(noteData),
      });

      if (!response.ok) throw new Error("Erro ao salvar nota");

      resetForm();
      fetchNotes(search); // Recarrega a lista

    } catch (error) {
      console.error(error);
      alert("Falha ao salvar. Verifique o console.");
    }
  };

  // 8. Função para APAGAR (DELETE)
  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja apagar esta nota?")) return;
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Erro ao apagar nota");
      fetchNotes(search); // Recarrega a lista
    } catch (error) {
      console.error(error);
      alert("Falha ao apagar.");
    }
  };

  // 9. Função para preparar EDIÇÃO
  const handleEdit = (note: Note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    window.scrollTo(0, 0); // Rola a página para o topo
  };

  // 10. Função para LIMPAR formulário
  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
  };

  // 11. O HTML (JSX)
  return (
    <main className="max-w-4xl mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold text-center mb-8">CRUD de Notas</h1>

      {/* --- Formulário --- */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 space-y-4">
        <h2 className="text-2xl font-semibold">{editingId ? "Editar Nota" : "Criar Nova Nota"}</h2>
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Conteúdo"
            rows={5}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition"
          >
            {editingId ? "Atualizar" : "Salvar"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-500 text-white font-semibold py-2 px-6 rounded-md hover:bg-gray-600 transition"
            >
              Cancelar Edição
            </button>
          )}
        </div>
      </form>

      {/* --- Busca --- */}
      <div className="mb-4">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar notas..."
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* --- Lista de Notas --- */}
      <div className="space-y-4">
        {notes.length === 0 && (
          <p className="text-center text-gray-500">
            {search ? `Nenhuma nota encontrada para "${search}"` : "Nenhuma nota criada ainda."}
          </p>
        )}

        {notes.map((note) => (
          <div key={note.id} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">{note.title}</h3>
            <p className="text-gray-700 mb-4 whitespace-pre-wrap">{note.content}</p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => handleEdit(note)}
                className="bg-yellow-500 text-white font-medium py-1 px-4 rounded-md hover:bg-yellow-600 transition"
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(note.id)}
                className="bg-red-500 text-white font-medium py-1 px-4 rounded-md hover:bg-red-600 transition"
              >
                Apagar
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}