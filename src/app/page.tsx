import { supabase } from '../lib/supabase';
import EbookCard from '../components/EbookCard';
import Link from 'next/link';

// O Next.js permite ler os parâmetros da URL (ex: ?categoria=geracoes) através do searchParams
export default async function Home({ searchParams }: { searchParams: { categoria?: string } }) {

  // Descobre qual é a categoria atual pela URL. Se não tiver nada, é 'todos'
  const categoriaAtiva = searchParams.categoria || 'todos';

  // 1. Buscando categorias
  const { data: categorias } = await supabase
    .from('categorias')
    .select('*')
    .order('ordem', { ascending: true });

  // 2. Buscando todos os ebooks visíveis
  const { data: ebooks, error } = await supabase
    .from('ebooks')
    .select('*')
    .eq('visivel', true)
    .order('created_at', { ascending: false });

  if (error) {
    return <div className="p-10 text-center text-red-600">Erro: {error.message}</div>;
  }

  // 3. Lógica de Filtro: Separa apenas os livros da categoria clicada
  const ebooksFiltrados = categoriaAtiva === 'todos'
    ? ebooks
    : ebooks?.filter((ebook) => {
      // Encontra a qual categoria esse ebook pertence
      const categoriaDoEbook = categorias?.find(c => c.id === ebook.categoria_id);
      // Verifica se o slug da categoria bate com o da URL
      return categoriaDoEbook?.slug === categoriaAtiva;
    });

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">

        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Acervo de Ebooks
          </h1>
          <p className="text-lg text-gray-600">
            Escolha uma categoria abaixo para explorar as obras.
          </p>
        </header>

        {/* Filtro de Categorias Dinâmico */}
        <section className="flex flex-wrap justify-center gap-3 mb-16">

          {/* Botão "Todos" */}
          <Link
            href="/"
            className={`px-6 py-2 rounded-full font-semibold shadow-sm transition-all ${categoriaAtiva === 'todos'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-900'
              }`}
          >
            Todos
          </Link>

          {/* Botões das categorias vindas do banco */}
          {categorias?.map((categoria) => (
            <Link
              key={categoria.id}
              href={`/?categoria=${categoria.slug}`}
              className={`px-6 py-2 rounded-full font-medium shadow-sm transition-all ${categoriaAtiva === categoria.slug
                  ? 'bg-gray-900 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-900'
                }`}
            >
              {categoria.nome}
            </Link>
          ))}
        </section>

        {/* Grid de Ebooks Filtrados */}
        {ebooksFiltrados && ebooksFiltrados.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ebooksFiltrados.map((ebook) => (
              <EbookCard key={ebook.id} ebook={ebook} />
            ))}
          </section>
        ) : (
          <div className="text-center p-20 border-2 border-dashed border-gray-300 rounded-2xl bg-white">
            <p className="text-gray-500 font-medium">Nenhum ebook encontrado nesta categoria.</p>
          </div>
        )}

      </div>
    </main>
  );
}