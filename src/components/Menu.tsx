"use client";

import { useState } from "react";
import { categories, menuItems, type Category } from "@/data/menu";

type Filter = "All" | Category;

const filters: Filter[] = ["All", ...categories];

export default function Menu() {
  const [selected, setSelected] = useState<Filter>("All");

  const visibleItems =
    selected === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selected);

  return (
    <section id="menu" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
        On the counter today
      </h2>

      <div role="group" aria-label="Filter menu by category" className="mt-8 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={selected === filter}
            onClick={() => setSelected(filter)}
            className="cursor-pointer rounded-md border-2 border-leaf px-4 py-2 font-semibold transition-colors hover:bg-leaf/10 aria-pressed:bg-leaf aria-pressed:text-mist"
          >
            {filter}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-x-14 md:grid-cols-2">
        {visibleItems.map((item) => (
          <li
            key={item.name}
            className="flex items-baseline justify-between gap-6 border-b border-leaf/20 py-5"
          >
            <div>
              <h3 className="font-display text-xl font-semibold">{item.name}</h3>
              <p className="mt-1 text-leaf/80">{item.description}</p>
            </div>
            <p className="text-lg font-bold text-cherry tabular-nums">
              ${item.price.toFixed(2)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
