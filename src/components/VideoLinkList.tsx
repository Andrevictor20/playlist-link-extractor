'use client';

import { useState } from 'react';
import { Copy, Download, Check, Clock, ExternalLink } from 'lucide-react';

interface PlaylistItem {
  index: number;
  title: string;
  url: string;
  duration?: string;
  thumbnail?: string;
}

interface VideoLinkListProps {
  data: {
    title: string;
    totalItems: number;
    items: PlaylistItem[];
  };
}

export default function VideoLinkList({ data }: VideoLinkListProps) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = data.items.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const copyToClipboard = async (text: string, index?: number) => {
    try {
      await navigator.clipboard.writeText(text);
      if (index !== undefined) {
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
      } else {
        setCopiedAll(true);
        setTimeout(() => setCopiedAll(false), 2000);
      }
    } catch (err) {
      console.error('Falha ao copiar', err);
    }
  };

  const copyAllLinks = () => {
    const allLinks = filteredItems.map(item => item.url).join('\n');
    copyToClipboard(allLinks);
  };

  const exportTxt = () => {
    const allLinks = filteredItems.map(item => item.url).join('\n');
    const blob = new Blob([allLinks], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `playlist-${data.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white mb-1 line-clamp-1">{data.title}</h2>
          <p className="text-sm text-gray-400">
            {filteredItems.length} {filteredItems.length === 1 ? 'vídeo' : 'vídeos'} encontrados
            {searchTerm && ` (de ${data.items.length})`}
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder="Filtrar por título..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            onClick={copyAllLinks}
            className="inline-flex items-center px-4 py-2 border border-gray-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-800 transition-colors"
          >
            {copiedAll ? <Check className="h-4 w-4 mr-2 text-green-500" /> : <Copy className="h-4 w-4 mr-2" />}
            {copiedAll ? 'Copiado!' : 'Copiar Tudo'}
          </button>
          <button
            onClick={exportTxt}
            className="inline-flex items-center px-4 py-2 bg-blue-600/10 border border-blue-500/30 rounded-lg text-sm font-medium text-blue-400 hover:bg-blue-600/20 transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            Exportar .txt
          </button>
        </div>
      </div>

      <div className="divide-y divide-gray-800/50 max-h-[600px] overflow-y-auto">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div key={item.index} className="p-4 hover:bg-gray-800/50 transition-colors flex items-center gap-4 group">
              <div className="flex-shrink-0 w-8 text-center text-gray-500 font-medium text-sm">
                {item.index}
              </div>
              
              {item.thumbnail && (
                <div className="flex-shrink-0 relative hidden sm:block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={item.thumbnail} 
                    alt={item.title} 
                    className="w-24 h-14 object-cover rounded-md opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  {item.duration && (
                    <div className="absolute bottom-1 right-1 bg-black/80 px-1 rounded text-[10px] text-white flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {item.duration}
                    </div>
                  )}
                </div>
              )}
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-200 truncate mb-1" title={item.title}>
                  {item.title}
                </p>
                <div className="flex items-center text-xs text-gray-500">
                  <a 
                    href={item.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-blue-400 transition-colors flex items-center truncate"
                  >
                    <ExternalLink className="h-3 w-3 mr-1 flex-shrink-0" />
                    <span className="truncate">{item.url}</span>
                  </a>
                </div>
              </div>

              <div className="flex-shrink-0 ml-4">
                <button
                  onClick={() => copyToClipboard(item.url, item.index)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                  title="Copiar link"
                >
                  {copiedIndex === item.index ? (
                    <Check className="h-5 w-5 text-green-500" />
                  ) : (
                    <Copy className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center text-gray-500">
            Nenhum vídeo encontrado com este título.
          </div>
        )}
      </div>
    </div>
  );
}
