import Link from "next/link";

interface EventCardProps {
  name: string;
  city: string;
  cost: string;
  skill: string;
  techTags: string[];
}

export default function EventCard({
  name,
  city,
  cost,
  skill,
  techTags,
}: EventCardProps) {
  const slug = name.replace(/\s+/g, "-");

  return (
    <Link href={`/events/${slug}`}>
      <div className="group cursor-pointer bg-white rounded-3xl shadow-2xl p-6 transition transform hover:-translate-y-2 hover:shadow-purple-500/50">
        {/* TITLE */}
        <h2 className="text-2xl font-extrabold text-indigo-900 group-hover:text-purple-700 mb-2">
          {name}
        </h2>

        {/* META */}
        <p className="text-gray-700 mb-3">
          📍 {city} • 💰 {cost}
        </p>

        {/* BADGES */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 bg-indigo-600 text-white rounded-full text-sm">
            {skill}
          </span>
          {techTags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-purple-100 text-purple-900 rounded-full text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <button className="w-full py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold group-hover:from-purple-600 group-hover:to-pink-600">
          View Event →
        </button>
      </div>
    </Link>
  );
}
