"use client";

type Props = {
  filters: any;
  setFilters: any;
};

export default function Filters({ filters, setFilters }: Props) {
  return (
    <div className="flex flex-wrap gap-4 mb-14 justify-center bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl">

      <select
       className="px-4 py-2 rounded-xl border-2 border-indigo-400 text-indigo-900 font-semibold focus:ring-2 focus:ring-purple-500"

        value={filters.city}
        onChange={(e) => setFilters({ ...filters, city: e.target.value })}
      >
        <option value="">All Cities</option>
        <option>Bangalore</option>
        <option>Hyderabad</option>
        <option>Chennai</option>
      </select>

      <select
       className="px-4 py-2 rounded-xl border-2 border-indigo-400 text-indigo-900 font-semibold focus:ring-2 focus:ring-purple-500"

        value={filters.category}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
      >
        <option value="">All Categories</option>
        <option>Frontend</option>
        <option>AI</option>
        <option>Fullstack</option>
      </select>

      <select
       className="px-4 py-2 rounded-xl border-2 border-indigo-400 text-indigo-900 font-semibold focus:ring-2 focus:ring-purple-500"

        value={filters.price}
        onChange={(e) => setFilters({ ...filters, price: e.target.value })}
      >
        <option value="">All Prices</option>
        <option>Free</option>
        <option>Paid</option>
      </select>
    </div>
  );
}
