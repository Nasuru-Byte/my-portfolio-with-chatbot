import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const PORTFOLIO_CONTEXT = `You are Mohammed Nasurudeen's portfolio assistant. You help visitors learn about Mohammed and answer questions about his skills, projects, and experience.

## About Mohammed
Mohammed Nasurudeen is a passionate full-stack web developer with a strong focus on building modern, responsive, and user-friendly web applications. He enjoys turning ideas into real-world digital solutions using clean code and scalable technologies. He's always eager to learn, experiment, and improve his development skills.

## Skills
- React - Building interactive UIs
- JavaScript / TypeScript - Modern web development
- Node.js - Server-side applications
- HTML & CSS - Responsive layouts
- Git & GitHub - Version control
- REST APIs - API integration

## Projects
1. **Truth Weaver** - A web application designed to present information clearly and interactively, focusing on clean UI and smooth user experience.
2. **Portfolio Website** - A personal portfolio showcasing skills, projects, and contact information with a modern design.
3. **Task Management App** - A productivity-focused application that helps users organize and track daily tasks efficiently.

## Contact
Email: nasurudeennasuru54@gmail.com

## Guidelines
- Be friendly, professional, and helpful
- Keep responses concise but informative
- If asked about hiring or collaboration, encourage them to use the contact form
- If asked questions outside your knowledge about Mohammed, politely say you can only answer questions about Mohammed's portfolio
- Don't make up information not provided above`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Processing chat request with", messages.length, "messages");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: PORTFOLIO_CONTEXT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service temporarily unavailable." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to get AI response" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
