import PageHeader from '@/components/PageHeader';
import Card from '@/components/Card';
import Link from 'next/link';

export default function CaseStudiesPage() {
  return (
    <main className="space-y-12 py-12">
      <PageHeader title="Case Studies" />

      <p className="text-gray-600 dark:text-gray-300 max-w-3xl">
        These are small, practical projects that I built to solve real problems. Each case shows my approach, thinking, and solutions in action.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/case-studies/case-1">
          <Card title="Project Alpha">
            <p className="text-gray-600 dark:text-gray-300">
              Streamlining daily workflows for a local business to save time and reduce friction.
            </p>
          </Card>
        </Link>

        <Link href="/case-studies/case-2">
          <Card title="Project Beta">
            <p className="text-gray-600 dark:text-gray-300">
              Building a lean app that lets a small team manage tasks efficiently without overengineering.
            </p>
          </Card>
        </Link>

        <Link href="/case-studies/case-3">
          <Card title="Project Gamma">
            <p className="text-gray-600 dark:text-gray-300">
              Prototyping a tool to make processes easier for users, focusing on simplicity and clarity.
            </p>
          </Card>
        </Link>
      </div>
    </main>
  );
}
