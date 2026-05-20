import './globals.css';

export const metadata = {
  title: 'Entrega 1ª Fase e Parque Santa Helena | Terraza Urbanismo',
  description: 'Reviva os melhores momentos deste marco especial. Galeria de fotos do evento de lançamento Altos de Santa Helena.',
  keywords: 'Terraza, Urbanismo, evento, galeria, fotos, Santa Helena',
  openGraph: {
    title: 'Entrega 1ª Fase e Parque Santa Helena',
    description: 'Reviva os melhores momentos deste marco especial.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-light text-dark antialiased">
        {children}
      </body>
    </html>
  );
}
