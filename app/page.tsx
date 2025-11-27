import Hero from '@/components/Hero';
import Card from '@/components/Card';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="space-y-16 py-12">
      {/* Hero */}
      <Hero
        title="I build simple, human apps"
        subtitle="Tech doesn’t need to be loud to work. It just needs to understand people."
        boundaryLine="I work only with committed people. If you’re serious about making something real, I’m here."
      />

      {/* Offerings */}
      <section className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold">Offerings</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card title="UX & Problem Framing">
            <p>Helping you understand what you actually need — not what trends say you should want.</p>
          </Card>
          <Card title="Mobile-First Web Apps">
            <p>Building lean, practical apps that work in the real world without overengineering.</p>
          </Card>
          <Card title="Rapid Prototypes">
            <p>Turning ideas into tangible, testable, and improvable products quickly.</p>
          </Card>
        </div>
      </section>

      {/* Process */}
      <section className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold">Process</h2>
        <div className="space-y-4">
          <Card title="1. Listen">
            <p>You talk. I ask questions. We map the real problem without the buzzwords.</p>
          </Card>
          <Card title="2. Design">
            <p>Structure, flow, and clarity — based on how actual humans behave.</p>
          </Card>
          <Card title="3. Build">
            <p>Creating practical apps with clean, readable, and documented code.</p>
          </Card>
          <Card title="4. Iterate">
            <p>Small improvements, tight feedback loops, and honest conversations.</p>
          </Card>
        </div>
      </section>

      {/* Selectivity */}
      <section className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold">Selectivity</h2>
        <p className="text-gray-600 dark:text-gray-300">
          I don’t work with people who “just want to try something.” I work with people who care enough to finish what they start. Respect, clarity, and commitment — everything else is noise.
        </p>
      </section>

      {/* Case Studies */}
      <section className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold">Case Studies</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/case-studies/case-1">
            <Card title="Project Alpha">
              <p>Small, practical solution improving daily workflows.</p>
            </Card>
          </Link>
          <Link href="/case-studies/case-2">
            <Card title="Project Beta">
              <p>Lean app that helps people accomplish real tasks efficiently.</p>
            </Card>
          </Link>
          <Link href="/case-studies/case-3">
            <Card title="Project Gamma">
              <p>Prototyping a tool that makes life easier for its users.</p>
            </Card>
          </Link>
        </div>
      </section>

      {/* Reflections */}
      <section className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold">Reflections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/reflections/post-1">
            <Card title="Lessons Learned">
              <p>Thoughts from real projects, successes, and failures alike.</p>
            </Card>
          </Link>
          <Link href="/reflections/post-2">
            <Card title="Future Direction">
              <p>Where I’m focusing next, both in projects and craft.</p>
            </Card>
          </Link>
          <Link href="/reflections/post-3">
            <Card title="UX Philosophy">
              <p>Reflections on building software that humans actually need.</p>
            </Card>
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold">About</h2>
        <p className="text-gray-600 dark:text-gray-300">
          I’m a mobile-first developer with a UX brain and an artist’s eye. I don’t chase trends or pretend to be senior. I think in terms of people, not frameworks. I build things that make someone’s day easier — and that’s enough for me.
        </p>
        <Link href="/about" className="text-blue-600 hover:text-blue-700 font-medium">
          Learn more →
        </Link>
      </section>

      {/* Contact CTA */}
      <section className="bg-gray-50 dark:bg-gray-900 -mx-4 px-4 py-12 rounded-lg space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
        <p className="text-gray-600 dark:text-gray-300">
          If you’re building something real — something that matters — let’s talk.
        </p>
        <Link href="/contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
          Get in Touch
        </Link>
      </section>
    </main>
  );
}
