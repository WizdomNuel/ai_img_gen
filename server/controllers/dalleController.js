import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateImage = async (req, res) => {
  console.log("API KEY EXISTS:", !!process.env.OPENAI_API_KEY);

  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const response = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024",
    });

    const imageBase64 = response.data[0].b64_json;

    res.status(200).json({
      success: true,
      photo: imageBase64,
    });
  } catch (error) {
    console.error("OPENAI ERROR FULL:", error);
    console.error("OPENAI ERROR RESPONSE:", error.response?.data);

    res.status(500).json({
      success: false,
      message: error.response?.data?.error?.message || error.message,
    });
  }
}
