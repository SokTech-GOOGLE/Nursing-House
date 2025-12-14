import Link from 'next/link';
import { modules } from './lib/questions';

export default function HomePage() {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold font-poppins text-indigo-600">Welcome to Nursing House</h2>
        <p className="text-lg mt-2 font-inter">Your comprehensive resource for nursing education. Select a module to start learning.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {modules.map((module) => (
          <Link key={module.slug} href={`/modules/${module.slug}`}>
            <div className="block p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out transform hover:-translate-y-1">
              <h3 className="text-2xl font-bold font-poppins text-gray-800 mb-4">{module.title}</h3>
              <p className="font-inter text-gray-600">{module.questions.length} questions</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
