// השף: המטבח בענן. רק הוא יודע מה יש בכל מנה.
const DISHES = {
  1: { dish: "עוגת גזר", nuts: true, answer: "כן, יש בה אגוזי מלך." },
  2: { dish: "סלט ירקות", nuts: false, answer: "לא, אין בו אגוזים." },
  3: { dish: "פסטה ברוטב פסטו", nuts: true, answer: "כן, יש ברוטב צנוברים וקשיו." },
};

const HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  // בלי הכותרת הזאת הדפדפן חוסם את האתר, שיושב בכתובת אחרת (CORS).
  "Access-Control-Allow-Origin": "*",
};

function reply(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: HEADERS });
}

export default {
  async fetch(request) {
    const id = new URL(request.url).searchParams.get("dish");
    if (id === null) {
      return reply({ error: "איזו מנה? שואלים כך: ?dish=1" }, 400);
    }
    if (!Object.hasOwn(DISHES, id)) {
      return reply({ error: "אין מנה כזאת בתפריט." }, 404);
    }
    return reply(DISHES[id]);
  },
};
