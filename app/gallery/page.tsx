"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart } from "lucide-react";
import Image from "next/image";
import FloatingHearts from "@/components/FloatingHearts";

// Placeholder images - Replace these with your own!
// You can use local images (put them in public/images/) or external URLs
const photos = [
    {
        id: 1,
        src: "/images/photo6.png",
        caption: "Kissing you 😘",
    },
    {
        id: 2,
        src: "/images/photo1.png",
        caption: "Being silly with you 🤪",
    },
    {
        id: 3,
        src: "/images/photo3.png",
        caption: "Us being us ❤️",
    },
    {
        id: 4,
        src: "/images/photo4.png",
        caption: "Cutie ❤️",
    },
        {
        id: 5,
        src: "/images/photo5.png",
        caption: "Nyam Nyam 😋",
    },
        {
        id: 6,
        src: "/images/photo2.png",
        caption: "Freaky ",
    },
];

export default function Gallery() {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    return (
        <div className="min-h-screen bg-pink-50 py-12 px-4 sm:px-6 lg:px-8 relative">
            <FloatingHearts />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-7xl mx-auto z-10 relative"
            >
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4 flex items-center justify-center gap-4">
                        <Heart className="fill-pink-600 animate-pulse" />
                        Our Memories together
                        <Heart className="fill-pink-600 animate-pulse" />
                    </h1>
                    <p className="text-xl text-pink-400">Every moment with you is a treasure ✨</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-fr">
                    {photos.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            layoutId={`card-${photo.id}`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative aspect-square overflow-hidden rounded-2xl cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white p-2"
                            onClick={() => setSelectedId(photo.id)}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div className="w-full h-full relative rounded-xl overflow-hidden">
                                <Image
                                    src={photo.src}
                                    alt={photo.caption}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                    <p className="text-white font-medium text-lg drop-shadow-md">{photo.caption}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
                        onClick={() => setSelectedId(null)}
                    >
                        <button
                            className="absolute top-4 right-4 text-white hover:text-pink-400 transition-colors z-50"
                            onClick={() => setSelectedId(null)}
                        >
                            <X size={40} />
                        </button>

                        {photos.map((photo) => {
                            if (photo.id === selectedId) {
                                return (
                                    <motion.div
                                        layoutId={`card-${photo.id}`}
                                        key={photo.id}
                                        className="relative w-full max-w-4xl max-h-[80vh] aspect-[4/3] bg-white rounded-2xl overflow-hidden shadow-2xl"
                                        onClick={(e: React.MouseEvent) => e.stopPropagation()}
                                    >
                                        <Image
                                            src={photo.src}
                                            alt={photo.caption}
                                            fill
                                            className="object-contain bg-black"
                                            sizes="100vw"
                                            priority
                                        />
                                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-center">
                                            <h3 className="text-2xl text-white font-bold">{photo.caption}</h3>
                                        </div>
                                    </motion.div>
                                );
                            }
                            return null;
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
