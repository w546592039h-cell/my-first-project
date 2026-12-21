
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method !== "POST") {
      return Response.json({ error: "请使用 POST 请求" }, {
        status: 405, headers: cors
      });
    }

    try {
      const body = await request.json();
      const topic = String(body.topic || "").trim();

      if (!topic || topic.length > 1000) {
        return Response.json({ error: "请输入有效主题" }, {
          status: 400, headers: cors
        });
      }

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: "请用中文生成一篇科普文章和短视频口播稿：" + topic
              }]
            }]
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return Response.json({ error: "AI 服务暂时不可用" }, {
          status: 502, headers: cors
        });
      }

      const result = data.candidates?.[0]?.content?.parts
        ?.map(p => p.text || "").join("\n") || "没有生成内容";

      return Response.json({ result }, { headers: cors });

    } catch (error) {
      return Response.json({ error: "请求失败" }, {
        status: 500, headers: cors
      });
    }
  }
};
