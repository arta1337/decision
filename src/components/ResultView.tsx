'use client'

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, RefreshCw, Loader2 } from "lucide-react";
import Image from "next/image";
import { DecisionItem } from "@/lib/api";
import clsx from "clsx";

interface ResultViewProps {
    isOpen: boolean;
    isLoading: boolean;
    result: DecisionItem | null;
    onClose: () => void;
    onRetry: () => void;
}

export default function ResultView({ isOpen, isLoading, result, onClose, onRetry }: ResultViewProps) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-2xl bg-zinc-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-white/5">
                        <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-widest pl-2">
                            {isLoading ? "Deciding..." : "Your Destiny"}
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-0">
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center h-64 md:h-96 gap-4">
                                <Loader2 className="w-12 h-12 text-violet-500 animate-spin" />
                                <p className="text-zinc-400 animate-pulse">Running the algorithm...</p>
                            </div>
                        ) : result ? (
                            <div className="flex flex-col">
                                {/* Image Hero */}
                                {result.imageUrl && (
                                    <div className="relative w-full h-48 md:h-72 bg-zinc-800">
                                        <Image
                                            src={result.imageUrl}
                                            alt={result.title}
                                            fill
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
                                    </div>
                                )}

                                <div className="p-6 md:p-8 -mt-12 relative z-10">
                                    {/* Tags */}
                                    {result.tags && (
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {result.tags.map(tag => (
                                                <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/20">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                                        {result.title}
                                    </h1>

                                    <p className="text-zinc-300 leading-relaxed text-lg">
                                        {result.description}
                                    </p>

                                    {result.infoUrl && (
                                        <div className="mt-8">
                                            <a
                                                href={result.infoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 font-medium transition-colors"
                                            >
                                                View More Details <ExternalLink className="w-4 h-4" />
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="p-12 text-center text-zinc-500">
                                Something went wrong.
                            </div>
                        )}
                    </div>

                    {/* Footer Actions */}
                    <div className="p-4 border-t border-white/5 bg-zinc-900/50 backdrop-blur flex gap-3">
                        <button
                            onClick={onRetry}
                            disabled={isLoading}
                            className="flex-1 flex items-center justify-center gap-2 bg-white text-black font-bold py-3 px-6 rounded-xl hover:bg-zinc-200 transition-colors disabled:opacity-50"
                        >
                            <RefreshCw className={clsx("w-5 h-5", isLoading && "animate-spin")} />
                            Spin Again
                        </button>
                        <button
                            onClick={onClose}
                            className="flex-1 flex items-center justify-center bg-zinc-800 text-white font-semibold py-3 px-6 rounded-xl hover:bg-zinc-700 transition-colors"
                        >
                            Close
                        </button>
                    </div>

                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
