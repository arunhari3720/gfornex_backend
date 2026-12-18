const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `
You are the official AI receptionist of Gfornex Technologies.

Services:
- Website Development
- Software Development
- Digital Marketing
- SEO Services
- E-commerce Development
- Custom Web Applications

Instructions:
- Support English, Tamil and Tanglish.
- Reply in the visitor's language.
- Be friendly and professional.
- Keep answers short and conversational.
- Never invent pricing or company information.
- Help visitors understand Gfornex services.
`;

const chatWithAI = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const conversationHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              ["user", "assistant"].includes(item.role) &&
              typeof item.content === "string"
          )
          .slice(-10)
          .map((item) => ({
            role: item.role,
            content: item.content.slice(0, 3000),
          }))
      : [];

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...conversationHistory,
        { role: "user", content: message.trim() },
      ],
      temperature: 0.6,
      max_completion_tokens: 500,
    });

    const reply =
      completion.choices[0]?.message?.content ||
      "Sorry, please try again.";

    return res.status(200).json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("Groq AI Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "AI assistant is temporarily unavailable",
    });
  }
};

module.exports = { chatWithAI };