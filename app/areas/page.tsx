import { listings } from "@/lib/listings";
import { nextTick } from "process";
import { setTimeout } from "timers/promises";

// TODO (Task 4c): rebuild this page at most once every hour.

export default function AreasPage() {
  // setTimeout()
  const areas: string[] = [];
  listings.forEach((l) => {
    if (!areas.includes(l.area)) {
      areas.push(l.area);
    }
  });
  return (
    <div>
      <h1>Areas we cover</h1>
      <ul>
        {areas.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </div>
  );
}
