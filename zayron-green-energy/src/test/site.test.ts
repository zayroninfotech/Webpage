import { expect, it } from "vitest";
import { solutions, pages } from "@/data/site";
it("provides a public route for each business segment", () => {
  expect(solutions.map(([id]) => id)).toEqual(["solar", "wind", "hybrid", "storage"]);
  for (const [id, name] of solutions)
    expect(pages["/solutions/" + id][0]).toBe(name);
});
it("marks storage as an option and omits the retired charging page", () => {
  expect(pages["/solutions/storage"][0]).toMatch(/optional/i);
  expect(pages).not.toHaveProperty("/solutions/ev");
});
it("keeps administration out of the sitemap", () =>
  expect(Object.keys(pages)).not.toContain("/admin"));
