import { NextResponse } from 'next/server';
import { Innertube } from 'youtubei.js';
import { parsePlaylistUrl } from '@/lib/parsePlaylistUrl';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json({ error: 'URL é obrigatória' }, { status: 400 });
    }

    const playlistId = parsePlaylistUrl(url);

    if (!playlistId) {
      return NextResponse.json({ error: 'URL inválida ou ID da playlist não encontrado' }, { status: 400 });
    }

    try {
      const yt = await Innertube.create();
      const playlist = await yt.getPlaylist(playlistId);
      
      // Attempt to load all items if playlist is large
      let itemsList = playlist.items;
      try {
        if (playlist.has_continuation) {
          // let's just try to get one more page if exists to cover up to 200 items, keeping it simple
          const next = await playlist.getContinuation();
          itemsList = itemsList.concat(next.items);
        }
      } catch (e) {
        // ignore continuation errors
      }
      
      const items = itemsList.map((item: any, index: number) => {
        let title = '';
        if (item.title && item.title.text) title = item.title.text;
        else if (item.metadata && item.metadata.title) title = item.metadata.title.text;
        else title = 'Vídeo ' + (index + 1);

        let videoId = item.id || item.content_id;
        let shortUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : '';

        let duration = '';
        if (item.duration) {
           duration = item.duration.text;
        }

        let thumbnail = '';
        if (item.thumbnails && item.thumbnails.length > 0) {
           thumbnail = item.thumbnails[0].url;
        } else if (item.content_image && item.content_image.image && item.content_image.image.length > 0) {
           thumbnail = item.content_image.image[0].url;
        }

        return {
          index: index + 1,
          title,
          url: shortUrl,
          duration,
          thumbnail,
        };
      });

      return NextResponse.json({
        title: playlist.info?.title || 'Playlist Extraída',
        totalItems: playlist.info?.total_items || items.length,
        items: items.filter((i: any) => i.url !== ''),
      });
    } catch (apiError: any) {
      console.error('API erro:', apiError);
      return NextResponse.json(
        { error: 'Não foi possível acessar a playlist. Verifique se o link está correto e se a playlist é pública.' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Erro na API:', error);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}
