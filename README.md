# Terraza Urbanismo - Galeria de Fotos de Evento

Landing page moderna, elegante e responsiva para galeria de fotos do evento "Entrega 1ª Fase e Parque Santa Helena" da marca Terraza Urbanismo.

## 🎨 Características

- **Design Premium**: Layout minimalista e sofisticado inspirado em galerias premium de fotografia
- **Galeria Responsiva**: Grid moderno estilo Pinterest que se adapta a todos os dispositivos
- **Integração Google Drive**: Carrega automaticamente fotos de uma pasta pública do Google Drive
- **Lightbox Moderno**: Visualização ampliada elegante de imagens
- **Download Individual**: Botão de download para cada foto
- **Buscas e Filtros**: Buscar por nome e filtrar por categoria
- **Compartilhamento Social**: Compartilhe fotos facilmente
- **Favoritos**: Marque fotos como favoritas
- **Performance**: Lazy loading e otimização de imagens
- **SEO Otimizado**: Meta tags e estrutura semântica
- **Animações Suaves**: Transições elegantes com Framer Motion

## 🚀 Tecnologias

- **Next.js 16+**: Framework React com SSR/SSG
- **React 19**: Biblioteca UI moderna
- **Tailwind CSS**: Estilização utilitária
- **Framer Motion**: Animações fluidas
- **Yet Another React Lightbox**: Componente lightbox moderno
- **React Icons**: Ícones SVG
- **Google Drive API**: Integração automática de imagens

## 📋 Requisitos

- Node.js 18+
- npm ou yarn
- Conta Google (para Google Drive API)

## 🔧 Instalação e Configuração

### 1. Clonar o repositório

```bash
git clone <repository-url>
cd altosdesantahelena
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar Google Drive API (Opcional)

Para integração com Google Drive:

1. Acesse [Google Cloud Console](https://console.cloud.google.com)
2. Crie um novo projeto
3. Ative a Google Drive API
4. Crie uma chave API (tipo "Chave de API")
5. Copie a chave para `.env.local`

### 4. Obter ID da Pasta do Google Drive

1. Abra a pasta no Google Drive
2. Copie o ID da URL: `https://drive.google.com/drive/folders/{FOLDER_ID}`
3. Compartilhe a pasta com "Qualquer pessoa com o link pode visualizar"
4. Adicione o ID ao arquivo `.env.local`

### 5. Configurar variáveis de ambiente

Crie um arquivo `.env.local`:

```env
NEXT_PUBLIC_GOOGLE_DRIVE_API_KEY=sua_chave_api
NEXT_PUBLIC_GOOGLE_DRIVE_FOLDER_ID=seu_id_pasta
```

## 🏃 Executar Localmente

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

## 🏗️ Build para Produção

```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
altosdesantahelena/
├── app/
│   ├── page.js           # Página principal
│   ├── layout.js         # Layout raiz
│   └── globals.css       # Estilos globais
├── components/
│   ├── Header.js         # Cabeçalho
│   ├── Hero.js           # Seção hero
│   ├── Gallery.js        # Galeria de fotos
│   ├── Footer.js         # Rodapé
│   └── LoadingScreen.js  # Tela de carregamento
├── lib/
│   └── googleDrive.js    # Utilitários Google Drive
├── public/               # Arquivos estáticos
├── package.json
├── tailwind.config.js    # Configuração Tailwind
└── next.config.js        # Configuração Next.js
```

## 🎯 Funcionalidades Principais

### Hero Section
- Fundo sofisticado com gradiente
- Título principal impactante
- Botão CTA com scroll suave
- Indicador de scroll animado

### Galeria
- Grid responsivo (1 coluna mobile, 2 tablet, 3 desktop)
- Efeito hover elegante com zoom de imagem
- Visualização ampliada em lightbox
- Contador de fotos
- Lazy loading automático

### Buscas e Filtros
- Barra de pesquisa em tempo real
- Filtros por categoria
- Limpar filtros rapidamente

### Ações por Foto
- **Visualizar**: Clique para abrir em lightbox
- **Baixar**: Botão para download em alta qualidade
- **Compartilhar**: Compartilhe via sistema nativo ou copie link
- **Favoritar**: Marque fotos preferidas

### Footer
- Informações da empresa
- Links rápidos
- Dados de contato
- Links redes sociais

## 🎨 Customização de Cores

Edite `tailwind.config.js` para alterar as cores:

```js
theme: {
  extend: {
    colors: {
      primary: '#2d5016',      // Verde principal
      secondary: '#8b7355',    // Marrom
      accent: '#d4a574',       // Tons terrosos
      light: '#f5f5f0',        // Fundo claro
      dark: '#090803',         // Texto escuro
    },
  },
}
```

## 🚀 Deploy

### Vercel (Recomendado)

```bash
npm install -g vercel
vercel
```

### Outras Plataformas

A aplicação é compatível com:
- Netlify
- AWS Amplify
- GitHub Pages (com adaptações)
- Render
- Railway

## 📱 Responsividade

- ✅ Mobile (320px+)
- ✅ Tablet (768px+)
- ✅ Desktop (1024px+)
- ✅ Large screens (1280px+)

## ♿ Acessibilidade

- Navegação por teclado
- Contraste adequado de cores
- Alt text em imagens
- Semântica HTML apropriada

## 📊 Performance

- Imagens otimizadas com Next.js Image
- Lazy loading automático
- CSS minificado e otimizado
- Sem JavaScript desnecessário
- Core Web Vitals otimizados

## 🔐 Segurança

- Proteção contra XSS
- Headers de segurança
- CORS configurado
- Validação de entrada

## 📝 Licença

© 2026 Terraza Urbanismo. Todos os direitos reservados.

## 🤝 Suporte

Para dúvidas ou problemas:
1. Verifique a documentação do Next.js
2. Consulte a documentação do Google Drive API
3. Abra uma issue no repositório

## 🎉 Recursos Extras Implementados

- ✅ Tela de loading elegante
- ✅ Mensagem "Suas memórias estão prontas para serem revividas ✨"
- ✅ Animações suaves ao abrir a página
- ✅ Logo da Terraza no topo
- ✅ Rodapé institucional elegante
- ✅ Filtro por categorias
- ✅ Barra de pesquisa por nome
- ✅ Contador de fotos disponíveis
- ✅ Compartilhamento social
- ✅ Sistema de favoritos
- ✅ Design premium com tons neutros, verdes e terrosos
- ✅ Muito espaço em branco e tipografia moderna
- ✅ SEO otimizado
- ✅ Carregamento rápido

---

Desenvolvido com ❤️ para Terraza Urbanismo
