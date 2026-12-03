
export async function sendChatMessage(message) {
  try {
    const response = await fetch("/api/ai/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.details || data.error || "Something went wrong."
      );
    }

    return data.reply;

  } catch (error) {
    console.error("Chat API Error:", error);

    throw error;
  }
}
