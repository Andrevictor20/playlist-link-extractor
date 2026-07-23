# Playlist Link Extractor 🎬

Um utilitário web minimalista e super-rápido para extrair links de playlists públicas do YouTube.
Desenvolvido com **Next.js**, **Tailwind CSS** e **youtubei.js**, esta aplicação funciona inteiramente no lado do servidor (sem depender da API oficial do Google ou uso de chaves), extraindo todos os vídeos e disponibilizando opções ágeis para cópia e exportação.

## ✨ Funcionalidades

- **Extração Rápida:** Cole o link de qualquer playlist do YouTube (mesmo com parâmetros estranhos como `?si=`) e deixe a mágica acontecer.
- **Bypass de Limites:** Suporte à paginação contínua e playlists grandes (testado com +150 vídeos sem problemas).
- **Sem API Key:** Baseado inteiramente no robusto _youtubei.js_, dispensando configuração de credenciais do YouTube.
- **Busca em Tempo Real:** Filtre instantaneamente os vídeos pelo título após a extração.
- **Cópia Inteligente:** Copie os links individualmente (com _feedback_ visual) ou copie todos de uma só vez para sua área de transferência.
- **Exportação .txt:** Baixe rapidamente um arquivo de texto limpo com os links (um por linha), automaticamente nomeado com o título da playlist.

## 🚀 Tecnologias

- **Framework:** Next.js 14+ (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS
- **Ícones:** Lucide React
- **Extração de Dados:** [youtubei.js](https://github.com/LuanRT/YouTube.js)

## 📦 Como rodar localmente

Clone o repositório e instale as dependências. É recomendado utilizar o `npm` mas você pode usar o seu gerenciador de pacotes favorito.

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/playlist-link-extractor.git

# 2. Acesse a pasta
cd playlist-link-extractor

# 3. Instale as dependências
npm install

# 4. Rode o servidor local
npm run dev
```

Após iniciar o servidor, abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🤝 Contribuição

Fique à vontade para abrir _issues_ e enviar _pull requests_. 
Qualquer ajuda para deixar o aplicativo melhor é bem-vinda!

## 📄 Licença

Este projeto é de código aberto e está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.
