'use client';

import { useState } from 'react';
import { PlaySquare } from 'lucide-react';
import PlaylistForm from '@/components/PlaylistForm';
import VideoLinkList from '@/components/VideoLinkList';

export default function Home() {
  const [playlistData, setPlaylistData] = useState<any>(null);

  return (
    <div className="min-h-screen bg-black text-gray-200 selection:bg-blue-500/30 font-sans">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-blue-600/10 rounded-2xl mb-6">
            <PlaySquare className="w-12 h-12 text-blue-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Playlist Link Extractor
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Cole o link de qualquer playlist pública do YouTube para extrair, copiar ou exportar todos os links dos vídeos instantaneamente.
          </p>
        </div>

        <div>
          <PlaylistForm onSuccess={setPlaylistData} />
          
          {playlistData && (
            <div className="mt-8">
              <VideoLinkList data={playlistData} />
            </div>
          )}
        </div>
      </main>

      <footer className="py-8 text-center text-sm text-gray-600 border-t border-gray-900 mt-auto">
        <p>Desenvolvido para extração rápida de links • O processamento é realizado no servidor e não armazenamos seus dados.</p>
      </footer>
    </div>
  );
}
