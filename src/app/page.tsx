'use client'

import { useState } from 'react';
import { Utensils, Wine, Clapperboard, Brain, Sparkles } from 'lucide-react';
import CategoryCard from '@/components/CategoryCard';
import ResultView from '@/components/ResultView';
import { getDecision, DecisionType, DecisionItem } from '@/lib/api';

export default function Home() {
  const [selectedType, setSelectedType] = useState<DecisionType | null>(null);
  const [result, setResult] = useState<DecisionItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDecide = async (type: DecisionType) => {
    setSelectedType(type);
    setLoading(true);
    setError(null);
    setIsModalOpen(true);
    setResult(null);

    // Artificial delay for "spinning" suspense
    const minDelay = new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const [data] = await Promise.all([getDecision(type), minDelay]);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch a decision. Please try again.");
      setResult(null); // Or set a failure state
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    if (selectedType) {
      handleDecide(selectedType);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[128px] animate-pulse delay-1000" />
      </div>

      <div className="z-10 text-center mb-12 max-w-2xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500 tracking-tight font-outfit">
          Decide For Me
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 font-light">
          Can't choose? Let the universe (and our algorithms) decide your next move.
        </p>
      </div>

      <div className="z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl">
        <CategoryCard
          title="Eat"
          icon={Utensils}
          onClick={() => handleDecide('eat')}
          color="from-orange-500/20 to-red-500/20"
          delay={0.1}
        />
        <CategoryCard
          title="Drink"
          icon={Wine}
          onClick={() => handleDecide('drink')}
          color="from-fuchsia-500/20 to-pink-500/20"
          delay={0.2}
        />
        <CategoryCard
          title="Watch"
          icon={Clapperboard}
          onClick={() => handleDecide('watch')}
          color="from-sky-500/20 to-indigo-500/20"
          delay={0.3}
        />
        <CategoryCard
          title="Learn"
          icon={Brain}
          onClick={() => handleDecide('learn')}
          color="from-emerald-500/20 to-teal-500/20"
          delay={0.4}
        />

        {/* Full width "Do Something" card */}
        <div className="md:col-span-2 lg:col-span-4 mt-4">
          <CategoryCard
            title="Do Something"
            icon={Sparkles}
            onClick={() => handleDecide('do')}
            color="from-amber-500/20 to-yellow-500/20"
            delay={0.5}
          />
        </div>
      </div>

      <ResultView
        isOpen={isModalOpen}
        isLoading={loading}
        result={result}
        onClose={() => setIsModalOpen(false)}
        onRetry={handleRetry}
      />

    </main>
  );
}
