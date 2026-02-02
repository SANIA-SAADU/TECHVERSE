import { events } from "@/data/events";
import { notFound } from "next/navigation";

interface EventPageProps {
  params: Promise<{ name: string }>;
}

export default async function EventDetail({ params }: EventPageProps) {
  // ✅ UNWRAP params (THIS FIXES YOUR ERROR)
  const { name } = await params;

  const eventName = name.replace(/-/g, " ");
  const event = events.find((e) => e.name === eventName);

  if (!event) return notFound();

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-fuchsia-900 p-8">
      <section className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8">

        <h1 className="text-5xl font-extrabold text-indigo-900 mb-4">
          {event.name}
        </h1>

        <p className="text-gray-800 text-lg mb-6">
          {event.overview}
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          <span className="px-4 py-2 bg-indigo-600 text-white rounded-full">
            {event.mode}
          </span>
          <span className="px-4 py-2 bg-purple-600 text-white rounded-full">
            {event.city}
          </span>
          <span className="px-4 py-2 bg-green-600 text-white rounded-full">
            {event.cost}
          </span>
          <span className="px-4 py-2 bg-pink-600 text-white rounded-full">
            {event.skill}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {event.techTags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-indigo-100 text-indigo-900 rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        <p className="text-gray-900 mb-2">
          <strong>Who should attend:</strong> {event.attend}
        </p>

        <p className="text-gray-900 mb-6">
          <strong>Who should skip:</strong> {event.skip}
        </p>

        <a
          href={event.link}
          target="_blank"
          className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-bold rounded-2xl hover:scale-105 transition"
        >
          🚀 Register / Visit Site
        </a>

      </section>
    </main>
  );
}
