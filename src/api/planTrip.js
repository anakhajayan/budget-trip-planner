// src/api/planTrip.js
export async function POST({ request }) {
  const { from, to, budget, days } = await request.json();

  // Simple budget calculations
  const travel = budget * 0.3;
  const stay = budget * 0.3 * days;
  const food = budget * 0.2 * days;
  const activities = budget * 0.2;

  const itinerary = [];
  for (let i = 1; i <= days; i++) {
    itinerary.push(`Day ${i}: Explore ${to}`);
  }

  return new Response(
    JSON.stringify({ travel, stay, food, activities, itinerary }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
