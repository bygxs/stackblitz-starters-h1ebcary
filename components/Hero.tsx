interface HeroProps {
  title: string;
  subtitle?: string;
  boundaryLine?: string; // optional
}

export default function Hero({ title, subtitle }: HeroProps) {
  return (
    <section className="w-full px-4 py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
