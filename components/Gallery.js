'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { FiSearch, FiDownload, FiShare2, FiFilter } from 'react-icons/fi';
import { AiFillHeart } from 'react-icons/ai';

// Mock data - Replace with actual Google Drive integration
const MOCK_IMAGES = [
  {
    id: '1',
    name: 'Lançamento do Evento',
    category: 'Abertura',
    downloadUrl: '/api/download/1',
    src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80',
  },
  {
    id: '2',
    name: 'Apresentação Oficial',
    category: 'Apresentação',
    downloadUrl: '/api/download/2',
    src: 'https://images.unsplash.com/photo-1540575467063-178f50002c4b?w=800&q=80',
  },
  {
    id: '3',
    name: 'Vista do Parque Santa Helena',
    category: 'Espaços',
    downloadUrl: '/api/download/3',
    src: 'https://images.unsplash.com/photo-1517614712202-14319a0bbf20?w=800&q=80',
  },
  {
    id: '4',
    name: 'Detalhe Arquitetônico',
    category: 'Arquitetura',
    downloadUrl: '/api/download/4',
    src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  },
  {
    id: '5',
    name: 'Público e Visitantes',
    category: 'Pessoas',
    downloadUrl: '/api/download/5',
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
  },
  {
    id: '6',
    name: 'Momento de Celebração',
    category: 'Celebração',
    downloadUrl: '/api/download/6',
    src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
  },
  {
    id: '7',
    name: 'Entardecer no Local',
    category: 'Espaços',
    downloadUrl: '/api/download/7',
    src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80',
  },
  {
    id: '8',
    name: 'Detalhe de Acabamento',
    category: 'Arquitetura',
    downloadUrl: '/api/download/8',
    src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
  },
];

export default function Gallery() {
  const [images, setImages] = useState(MOCK_IMAGES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [favorites, setFavorites] = useState(new Set());
  const [loading, setLoading] = useState(false);

  // Get unique categories
  const categories = useMemo(() => {
    return ['', ...new Set(images.map((img) => img.category))];
  }, [images]);

  // Filter images
  const filteredImages = useMemo(() => {
    return images.filter((image) => {
      const matchesSearch =
        searchTerm === '' ||
        image.name.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === '' || image.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [images, searchTerm, selectedCategory]);

  // Handle download
  const handleDownload = (image) => {
    const link = document.createElement('a');
    link.href = image.downloadUrl || image.src;
    link.download = image.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle share
  const handleShare = (image) => {
    const shareData = {
      title: 'Terraza Urbanismo',
      text: `Confira esta foto do evento: ${image.name}`,
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData);
    } else {
      const text = `${shareData.text} - ${shareData.url}`;
      navigator.clipboard.writeText(text);
      alert('Link copiado para a área de transferência!');
    }
  };

  // Toggle favorite
  const toggleFavorite = (imageId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(imageId)) {
      newFavorites.delete(imageId);
    } else {
      newFavorites.add(imageId);
    }
    setFavorites(newFavorites);
  };

  return (
    <section id="galeria" className="bg-light min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
            Galeria de Fotos
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore {filteredImages.length} de {images.length} fotos do nosso evento memorável
          </p>
        </motion.div>

        {/* Search and filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 space-y-4"
        >
          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar fotos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 bg-white border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
            />
            <FiSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-3 items-center">
            <FiFilter className="text-gray-600" />
            {categories.map((category) => (
              <button
                key={category || 'all'}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white'
                }`}
              >
                {category ? category : 'Todas'}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true, amount: 0.3 }}
              className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image container */}
              <div
                className="relative h-64 md:h-72 overflow-hidden bg-gray-200 cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                <Image
                  src={image.src}
                  alt={image.name}
                  fill
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>

                {/* Zoom icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M15.5 1h-8C6.12 1 5 2.12 5 3.5v17C5 21.88 6.12 23 7.5 23h8c1.38 0 2.5-1.12 2.5-2.5v-17C18 2.12 16.88 1 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z" />
                  </svg>
                </div>
              </div>

              {/* Image info */}
              <div className="p-4">
                <h3 className="font-semibold text-primary text-lg mb-1 line-clamp-2">{image.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{image.category}</p>

                {/* Action buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDownload(image)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-all text-sm font-semibold"
                  >
                    <FiDownload /> Baixar
                  </button>
                  <button
                    onClick={() => handleShare(image)}
                    className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-200 text-primary rounded-lg hover:bg-gray-300 transition-all"
                  >
                    <FiShare2 />
                  </button>
                  <button
                    onClick={() => toggleFavorite(image.id)}
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                      favorites.has(image.id)
                        ? 'bg-red-100 text-red-600'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    <AiFillHeart />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty state */}
        {filteredImages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <p className="text-gray-600 text-lg">Nenhuma foto encontrada com esses critérios.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
              }}
              className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-all"
            >
              Limpar filtros
            </button>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={filteredImages.map((img) => ({
          src: img.src,
          title: img.name,
          description: img.category,
        }))}
        render={{
          buttonPrev: filteredImages.length > 1 ? undefined : () => null,
          buttonNext: filteredImages.length > 1 ? undefined : () => null,
        }}
      />
    </section>
  );
}
