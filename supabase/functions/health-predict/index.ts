import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { healthData } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = `You are a medical AI health risk assessment assistant. Analyze the provided lifestyle and health data, then return a JSON response with this EXACT structure (no markdown, no code fences, just raw JSON):
{
  "overallScore": <number 0-100, higher = healthier>,
  "riskLevel": "<Low|Moderate|High|Critical>",
  "risks": [
    {
      "category": "<e.g. Cardiovascular, Diabetes, Respiratory, Mental Health>",
      "risk": "<Low|Moderate|High|Critical>",
      "score": <number 0-100>,
      "description": "<one sentence explanation>"
    }
  ],
  "recommendations": [
    "<actionable health recommendation>"
  ],
  "insights": "<2-3 sentence overall health summary>"
}

Provide 3-5 risk categories and 4-6 recommendations. Be medically informed but note this is for educational purposes only.`;

    const userPrompt = `Analyze this health data and provide a risk assessment:
- Age: ${healthData.age}
- Gender: ${healthData.gender}
- Height: ${healthData.height} cm
- Weight: ${healthData.weight} kg
- BMI: ${(healthData.weight / ((healthData.height / 100) ** 2)).toFixed(1)}
- Sleep hours per night: ${healthData.sleepHours}
- Exercise days per week: ${healthData.exerciseDays}
- Daily water intake: ${healthData.waterIntake} liters
- Smoking: ${healthData.smoking}
- Alcohol consumption: ${healthData.alcohol}
- Stress level (1-10): ${healthData.stressLevel}
- Diet type: ${healthData.diet}
- Family history: ${healthData.familyHistory || "None reported"}
- Existing conditions: ${healthData.existingConditions || "None reported"}`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        stream: false,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI analysis failed" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    // Parse the JSON from AI response
    let assessment;
    try {
      // Strip any markdown code fences if present
      const cleaned = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      assessment = JSON.parse(cleaned);
    } catch {
      console.error("Failed to parse AI response:", content);
      return new Response(JSON.stringify({ error: "Failed to parse AI assessment" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ assessment }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("Health predict error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
