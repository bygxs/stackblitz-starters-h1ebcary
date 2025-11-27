import PageHeader from '@/components/PageHeader';
import Card from '@/components/Card';
import Link from 'next/link';

export default function ReflectionsPage() {
  return (
    <main className="space-y-12 py-12">
      <PageHeader title="Reflections" />

      <p className="text-gray-600 dark:text-gray-300 max-w-3xl">
        Thoughts, lessons, and ideas from the projects I build. A place to share what works, what doesn’t, and how I approach problems.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/reflections/post-1">
          <Card title="Lessons Learned">
            <p className="text-gray-600 dark:text-gray-300">
              Honest takeaways from real projects — successes, failures, and everything in between.
            </p>
          </Card>
        </Link>

        <Link href="/reflections/post-2">
          <Card title="Future Direction">
            <p className="text-gray-600 dark:text-gray-300">
              Ideas and experiments I’m exploring next, driven by user needs and practical thinking.
            </p>
          </Card>
        </Link>

        <Link href="/reflections/post-3">
          <Card title="UX Philosophy">
            <p className="text-gray-600 dark:text-gray-300">
              Reflections on designing software that serves real people, not just tech trends.
            </p>
          </Card>
        </Link>
      </div>
    </main>
  );
}
