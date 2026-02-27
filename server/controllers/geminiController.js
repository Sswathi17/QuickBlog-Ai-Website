import main from "../configs/gemini.js";

export const generateAI = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt missing",
      });
    }

    console.log("Generating blog for:", prompt);

    const content = await main(
      prompt + " Generate a detailed blog post in simple text format."
    );

    res.status(200).json({
      success: true,
      content,
      modelUsed: "gemini-2.0-flash",
    });

  } catch (error) {
    console.error("AI Generation Error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate content",
    });
  }
};