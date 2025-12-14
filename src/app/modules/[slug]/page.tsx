import { modules } from '@/app/lib/questions';
import { notFound } from 'next/navigation';
import Question from '@/app/components/Question';
import Link from 'next/link';

export default function ModulePage({ params }: { params: { slug: string } }) {
  const module = modules.find((m) => m.slug === params.slug);

  if (!module) {
    notFound();
  }

  return (
    <div>
        <Link href="/">
        <p className="text-indigo-600 font-inter mb-8">← Back to Modules</p>
      </Link>
      <h1 className="text-4xl font-bold font-poppins text-gray-800 mb-2">{module.title}</h1>
      <p className="text-lg text-gray-600 font-inter mb-8">Test your knowledge with these questions.</p>

      <div className="space-y-6">
        {module.questions.map((q, index) => (
          <Question key={index} question={q.question} options={q.options} answer={q.answer} />
        ))}
      </div>
    </div>
  );
}
