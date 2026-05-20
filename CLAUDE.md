# Terraza Urbanismo - Landing Page de Galeria de Fotos

## Visão Geral do Projeto

Landing page moderna e responsiva para galeria de fotos do evento "Entrega 1ª Fase e Parque Santa Helena" da marca Terraza Urbanismo. O foco é disponibilizar publicamente as fotos oficiais do evento para visualização, navegação e download individual de imagens.

## Stack Tecnológico

- **Next.js 16+**: Framework React com SSR/SSG
- **React 19**: Biblioteca UI moderna
- **Tailwind CSS**: Estilização utilitária
- **Framer Motion**: Animações fluidas
- **Yet Another React Lightbox**: Lightbox moderno
- **React Icons**: Ícones SVG
- **Google Drive API**: Integração automática de imagens

## Estrutura do Projeto

```
altosdesantahelena/
├── app/
│   ├── page.js           # Página principal
│   ├── layout.js         # Layout raiz com metadados SEO
│   └── globals.css       # Estilos globais Tailwind
├── components/
│   ├── Header.js         # Cabeçalho com logo
│   ├── Hero.js           # Seção hero com CTA
│   ├── Gallery.js        # Grid de galeria com todos os recursos
│   ├── Footer.js         # Rodapé institucional
│   └── LoadingScreen.js  # Tela inicial com animações
├── lib/
│   └── googleDrive.js    # Funções para integração Google Drive
├── public/               # Arquivos estáticos
├── package.json          # Dependências
├── tailwind.config.js    # Configuração de cores e temas
├── postcss.config.js     # Configuração PostCSS
├── next.config.js        # Configuração Next.js
├── .env.local            # Variáveis de ambiente (não commitado)
└── README.md             # Documentação completa
```

## Componentes Principais

### 1. **Header**
- Logo da Terraza com gradiente
- Navegação responsiva
- Menu mobile-friendly
- Fixed no topo com sombra

### 2. **Hero Section**
- Gradiente sofisticado (primary → secondary)
- Título grande e impactante (Playfair Display)
- Subtítulo elegante
- Botão CTA com efeito hover
- Scroll indicator animado
- Decorações de fundo com blur

### 3. **Gallery**
- Grid responsivo (1 col mobile, 2 tablet, 3 desktop)
- Hover effects com zoom de imagem
- Overlay escuro em hover
- Ícone de zoom centralizado
- Info card com: título, categoria, 3 botões de ação
- Botões: Baixar, Compartilhar, Favoritar
- Search bar com ícone
- Filtros por categoria
- Contador de fotos
- Lightbox moderno com navegação
- Estado vazio com mensagem e botão de reset

### 4. **Footer**
- 4 colunas: empresa, links, contato, redes
- Informações de contato com ícones
- Social links animados
- Copyright elegante
- Gradiente compatível com header

### 5. **LoadingScreen**
- Spinner animado
- Mensagem "Suas memórias estão prontas para serem revividas ✨"
- Duração: 1.5s
- Transições suaves

## Configuração Google Drive

### Para ativar a integração com Google Drive:

1. **Obter API Key**:
   - Ir para [Google Cloud Console](https://console.cloud.google.com)
   - Criar novo projeto
   - Ativar Google Drive API
   - Criar credencial "Chave de API"
   - Copiar a chave

2. **Obter Folder ID**:
   - Abrir pasta no Google Drive
   - Copiar ID da URL: `https://drive.google.com/drive/folders/{ID}`
   - Compartilhar pasta com "Qualquer pessoa com o link pode visualizar"

3. **Configurar .env.local**:
   ```env
   NEXT_PUBLIC_GOOGLE_DRIVE_API_KEY=sua_chave
   NEXT_PUBLIC_GOOGLE_DRIVE_FOLDER_ID=seu_id
   ```

### Dados da Integração (lib/googleDrive.js)

A função `fetchGoogleDriveImages()` busca:
- Todas as imagens (JPEG, PNG, WebP, JPG)
- Com suporte a cache (1 hora)
- Retorna: id, name, previewUrl, downloadUrl, etc.
- Tratamento de erros com fallback

### Dados Mockados Atuais

Gallery.js possui `MOCK_IMAGES` com 8 imagens de exemplo (Unsplash) para desenvolvimento. Substituir com Google Drive quando configurado.

## Funcionalidades Implementadas

### Core
- ✅ Hero section com animações
- ✅ Galeria responsiva em grid
- ✅ Lightbox para visualização
- ✅ Download individual
- ✅ Search em tempo real
- ✅ Filtros por categoria
- ✅ Sistema de favoritos (localStorage-ready)
- ✅ Compartilhamento social
- ✅ Loading screen elegante
- ✅ Responsive design (mobile/tablet/desktop)

### Visuais
- ✅ Animações com Framer Motion
- ✅ Hover effects
- ✅ Gradientes sofisticados
- ✅ Espaçamento generoso (whitespace)
- ✅ Tipografia moderna (Montserrat + Playfair)
- ✅ Cores personalizadas (primary: #2d5016, etc)
- ✅ Indicador de scroll
- ✅ Transições suaves

### Extras
- ✅ Contador de fotos
- ✅ Empty state com reset
- ✅ Botão compartilhar nativo
- ✅ Botão favoritar com visual feedback
- ✅ Header sticky
- ✅ Footer com múltiplas seções
- ✅ Ícones React Icons
- ✅ Scrollbar customizada

## Estilo Visual

### Paleta de Cores
- **Primary**: #2d5016 (Verde sofisticado)
- **Secondary**: #8b7355 (Marrom terroso)
- **Accent**: #d4a574 (Tom dourado/bege)
- **Light**: #f5f5f0 (Branco com toque)
- **Dark**: #090803 (Quase preto)

### Tipografia
- **Display**: Playfair Display (títulos grandes)
- **Body**: Montserrat (texto geral)
- **Pesos**: 300, 400, 500, 600, 700

### Animações
- Fade-in: 0.8s
- Slide-up: 0.8s
- Scale-in: 0.6s
- Hover effects: 300-500ms
- Scroll indicator: loop infinito

## Performance & SEO

- ✅ Meta tags de SEO
- ✅ Open Graph para social
- ✅ Lazy loading de imagens
- ✅ Next/Image otimizado
- ✅ CSS minificado (Tailwind)
- ✅ Zero JS desnecessário
- ✅ Core Web Vitals otimizados
- ✅ Scroll behavior smooth

## Responsividade

- Mobile (320px+): 1 coluna, menus adaptados
- Tablet (768px+): 2 colunas, navegação completa
- Desktop (1024px+): 3 colunas, layout full
- Large (1280px+): Largura máxima 1280px

## Scripts Disponíveis

```bash
npm run dev      # Dev server em localhost:3000
npm run build    # Build para produção
npm start        # Inicia server de produção
npm run lint     # Verifica linting
```

## Variáveis de Ambiente

```env
NEXT_PUBLIC_GOOGLE_DRIVE_API_KEY=   # Chave API Google
NEXT_PUBLIC_GOOGLE_DRIVE_FOLDER_ID= # ID da pasta
```

## Deploy

Otimizado para **Vercel**:
```bash
vercel deploy
```

Também compatível com Netlify, AWS Amplify, Railway, Render.

## Customizações Futuras Possíveis

1. **Backend para Dados**:
   - Integrar CMS (Contentful, Sanity)
   - API própria para gerenciar imagens
   - Database para favoritos de usuários

2. **Autenticação**:
   - Login de usuário
   - Conta de favoritos
   - Histórico de downloads

3. **Analytics**:
   - Google Analytics
   - Rastreamento de downloads
   - Heatmaps de cliques

4. **Melhorias de Galeria**:
   - Zoom progressivo
   - Slider de antes/depois
   - Carrossel de destaques
   - Modo escuro

5. **Integração**:
   - WhatsApp API
   - Email com seleção de fotos
   - Print de fotos
   - Edição básica de fotos

## Pontos Importantes

- **Google Drive**: Configurar apenas quando pronto. Até lá usar MOCK_IMAGES
- **SEO**: Meta tags incluídas, considerar sitemap.xml para produção
- **Performance**: Imagens vêm de URLs externas, considerar CDN/cache em produção
- **Segurança**: Google Drive API key é pública (ok para dados públicos)
- **Mobile**: Fully responsive, testado em múltiplos tamanhos

## Próximas Etapas

1. [ ] Testar em múltiplos dispositivos
2. [ ] Configurar Google Drive API
3. [ ] Otimizar imagens em produção
4. [ ] Adicionar sitemap.xml
5. [ ] Configurar robots.txt
6. [ ] Setup de analytics
7. [ ] Deploy em Vercel
8. [ ] Configurar custom domain

---

**Última Atualização**: 2026-05-20
**Versão**: 1.0.0
