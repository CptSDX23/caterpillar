export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "https://cptsdx23.github.io",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    // Handle browser CORS
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      
      if (request.method === "GET") {
        const { results } = await env.DB.prepare(
          "SELECT id, name, message, created_at FROM entries ORDER BY id DESC LIMIT 50"
        ).all();

        return Response.json(results, { headers: corsHeaders });
      }

      if (request.method === "POST") {
        const { name, message } = await request.json();

        if (!name || !message) {
          return new Response("Missing name or message", { status: 400, headers: corsHeaders });
        }

        await env.DB.prepare(
          "INSERT INTO entries (name, message) VALUES (?, ?)"
        ).bind(name, message).run();

        return Response.json({ success: true }, { status: 201, headers: corsHeaders });
      }

      return new Response("Method not allowed", { status: 405, headers: corsHeaders });
    } catch (err) {
      return new Response(err.message, { status: 500, headers: corsHeaders });
    }
  },
};
