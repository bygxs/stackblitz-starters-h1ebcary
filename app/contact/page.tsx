import PageHeader from '@/components/PageHeader';
import Card from '@/components/Card';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <main className="space-y-12 py-12">
      <PageHeader title="Contact" />

      <p className="text-gray-600 dark:text-gray-300 max-w-3xl">
        If you’re building something real — a project that matters — reach out. I work only with people who are serious about seeing things through.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Send a Message">
          <ContactForm />
        </Card>

        <div className="space-y-6">
          <Card title="Email">
            <p className="text-gray-600 dark:text-gray-300">hi@blumbini.com</p>
          </Card>

          <Card title="Availability">
            <p className="text-gray-600 dark:text-gray-300">
              I respond quickly to serious inquiries. Flexible hours, no nonsense.
            </p>
          </Card>
        </div>
      </div>
    </main>
  );
}
