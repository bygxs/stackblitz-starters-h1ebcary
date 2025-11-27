import PageHeader from '@/components/PageHeader';

export default function AboutPage() {
  return (
    <main className="space-y-12 py-12">
      <PageHeader title="About" />

      <section className="prose prose-gray dark:prose-invert max-w-none space-y-4">
        <p className="text-lg text-gray-600 dark:text-gray-300">
          I’m a mobile-first developer with a UX brain and an artist’s eye. I don’t chase trends or pretend to be senior. I think in terms of people, not frameworks. I build things that make someone’s day easier — and that’s enough for me.
        </p>

        <h3 className="text-2xl font-bold mt-8">My Values</h3>
        <ul className="space-y-2 text-gray-600 dark:text-gray-300">
          <li>Empathy: understanding real needs first</li>
          <li>Clarity: simple, readable, practical solutions</li>
          <li>Commitment: working only with people who see things through</li>
          <li>Human-first: technology should serve people, not the other way around</li>
        </ul>

        <h3 className="text-2xl font-bold mt-8">My Approach</h3>
        <p className="text-gray-600 dark:text-gray-300">
          I listen first, design second, and build last. Every step is guided by real problems and the humans who face them. Nothing flashy. Nothing unnecessary. Just solutions that work.
        </p>
      </section>
    </main>
  );
}
