import PageHeader from '@/components/PageHeader';

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <main className="space-y-12 py-12">
      <PageHeader title="Case Study" />

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-4">
        <h2 className="text-2xl font-bold">Project Overview</h2>
        <p className="text-gray-600 dark:text-gray-300">
          This project represents a significant achievement in modernizing operations and driving efficiency across the organization.
        </p>

        <h2 className="text-2xl font-bold mt-8">Challenge</h2>
        <p className="text-gray-600 dark:text-gray-300">
          The organization faced challenges with legacy systems and disconnected workflows that hindered productivity.
        </p>

        <h2 className="text-2xl font-bold mt-8">Solution</h2>
        <p className="text-gray-600 dark:text-gray-300">
          We implemented an integrated approach combining strategy, technology, and training to transform their operations.
        </p>

        <h2 className="text-2xl font-bold mt-8">Results</h2>
        <ul className="space-y-2 text-gray-600 dark:text-gray-300">
          <li>Improved efficiency by streamlining workflows</li>
          <li>Enhanced team collaboration and communication</li>
          <li>Delivered measurable business impact</li>
        </ul>
      </div>
    </main>
  );
}
