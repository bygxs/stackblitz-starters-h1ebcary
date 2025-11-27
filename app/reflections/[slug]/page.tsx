import PageHeader from '@/components/PageHeader';
import MarkdownRenderer from '@/components/MarkdownRenderer';

interface ReflectionPageProps {
  params: {
    slug: string;
  };
}

const markdownContent = `
# Lessons Learned

We've learned that the best outcomes come from deep collaboration and a commitment to understanding every aspect of the challenge at hand.

## Key Takeaways

- **Listen first**: Understanding needs comes before solutions
- **Iterate thoughtfully**: Refinement leads to excellence
- **Communicate openly**: Transparency builds trust

Our journey continues to shape how we approach every new partnership.
`;

export default function ReflectionPage({ params }: ReflectionPageProps) {
  return (
    <main className="space-y-12 py-12">
      <PageHeader title="Reflection" />

      <MarkdownRenderer content={markdownContent} />
    </main>
  );
}
