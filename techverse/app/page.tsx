"use client";

import { useState, useEffect } from "react";
import { events } from "@/data/events";
import EventCard from "@/components/EventCard";

export default function EventsPage() {
  const [filters, setFilters] = useState({
    city: "",
    cost: "",
    skill: "",
    techTag: "",
  });

  // Load saved homepage preferences
  useEffect(() => {
    if (typeof window !== "undefined") {
      const prefs = localStorage.getItem("techversePrefs");
      if (prefs) setFilters(JSON.parse(prefs));
    }
  }, []);

  const filteredEvents = events.filter((event) => {
    return (
      (!filters.city || event.city === filters.city) &&
      (!filters.cost || event.cost === filters.cost) &&
      (!filters.skill || event.skill === filters.skill) &&
      (!filters.techTag || event.techTags.includes(filters.techTag))
    );
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 p-6">
      {/* HERO */}
      <section className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-purple-900 mb-2">
          Explore Tech Events
        </h1>
        <p className="text-indigo-700 text-lg md:text-xl">
          {filteredEvents.length} events match your preferences
        </p>
      </section>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-4 mb-12 justify-center bg-white p-6 rounded-3xl shadow-xl">
        {["city", "cost", "skill", "techTag"].map((f) => (
          <select
            key={f}
            value={filters[f as keyof typeof filters]}
            onChange={(e) =>
              setFilters({ ...filters, [f]: e.target.value })
            }
            className="px-4 py-2 border-2 border-purple-300 rounded-xl focus:ring-2 focus:ring-purple-400 bg-purple-50 text-purple-900 font-medium"
          >
            <option value="">
              {f === "city"
                ? "All Cities"
                : f === "cost"
                ? "All Costs"
                : f === "skill"
                ? "All Skills"
                : "All Tech Tags"}
            </option>

            {f === "city" && (
              <>
                <option value="Remote">Remote</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
              </>
            )}
            {f === "cost" && (
              <>
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
              </>
            )}
            {f === "skill" && (
              <>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </>
            )}
            {f === "techTag" && (
              <>
                <option value="React">React</option>
                <option value="JavaScript">JavaScript</option>
                <option value="Python">Python</option>
                <option value="HTML">HTML</option>
                <option value="CSS">CSS</option>
              </>
            )}
          </select>
        ))}
      </div>

      {/* EVENT CARDS */}
      {filteredEvents.length === 0 ? (
        <p className="text-center text-purple-800 text-lg font-semibold">
          No events match your preferences.
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <EventCard key={event.name} {...event} />
          ))}
        </div>
      )}
    </main>
  );
}
