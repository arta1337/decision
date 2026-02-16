'use client'

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import clsx from "clsx";

interface CategoryCardProps {
    title: string;
    icon: LucideIcon;
    onClick: () => void;
    color: string;
    delay?: number;
}

export default function CategoryCard({ title, icon: Icon, onClick, color, delay = 0 }: CategoryCardProps) {
    return (
        <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={clsx(
                "relative group flex flex-col items-center justify-center p-8 rounded-2xl",
                "bg-zinc-900/50 backdrop-blur-md border border-white/5 shadow-xl",
                "overflow-hidden transition-all duration-300",
                "hover:border-white/20 hover:shadow-2xl hover:shadow-violet-500/20",
                "w-full h-48 md:h-64"
            )}
        >
            <div className={clsx(
                "absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br",
                color
            )} />

            <div className="z-10 bg-zinc-800/50 p-4 rounded-full mb-4 border border-white/10 group-hover:border-white/30 transition-colors">
                <Icon className="w-8 h-8 text-zinc-100" />
            </div>

            <h3 className="z-10 text-xl font-bold text-zinc-100 tracking-wide font-outfit">
                {title}
            </h3>

            <p className="z-10 text-xs text-zinc-400 mt-2 font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                Click to decide
            </p>
        </motion.button>
    );
}
