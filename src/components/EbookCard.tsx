interface Ebook {
  em_promocao: boolean;
  imagem_url: string;
  titulo: string;
  descricao: string;
  preco_original: number;
  preco_promocional?: number;
  link_hotmart: string;
}

export default function EbookCard({ ebook }: { ebook: Ebook }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col h-full relative">

      {/* Etiqueta de Oferta (Só aparece se estiver em promoção) */}
      {ebook.em_promocao && (
        <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-sm">
          OFERTA
        </div>
      )}

      {/* Capa do Ebook */}
      <div className="h-64 overflow-hidden bg-gray-100">
        {/* Adicionamos a linha abaixo para o Next.js não reclamar da tag img normal */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ebook.imagem_url}
          alt={ebook.titulo}
          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Conteúdo */}
      <div className="p-5 flex flex-col grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {ebook.titulo}
        </h3>
        <p className="text-gray-600 text-sm mb-6 line-clamp-3 grow">
          {ebook.descricao}
        </p>

        {/* Lógica de Preços */}
        <div className="mb-5">
          {/* Mudança aqui: Verificamos também se o preco_promocional existe de fato */}
          {ebook.em_promocao && ebook.preco_promocional ? (
            <div className="flex flex-col">
              <span className="text-sm text-gray-400 line-through">
                R$ {ebook.preco_original.toFixed(2).replace('.', ',')}
              </span>
              <span className="text-2xl font-extrabold text-green-600">
                R$ {ebook.preco_promocional.toFixed(2).replace('.', ',')}
              </span>
            </div>
          ) : (
            <span className="text-2xl font-extrabold text-gray-900">
              R$ {ebook.preco_original.toFixed(2).replace('.', ',')}
            </span>
          )}
        </div>

        {/* Botão de Compra */}
        <a
          href={ebook.link_hotmart}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-xl transition-colors"
        >
          Comprar Agora
        </a>
      </div>
    </div>
  );
}