
export default function errorHandler(error, req, res, next) {
  console.error("Full Gemini Error:", error);

  if (res.headersSent) {
    return next(error);
  }

  const status = error.status || error.statusCode || 500;

  let message = "Something went wrong. Please try again.";

  if (status === 429) {
    message = "Gemini API quota exceeded or too many requests. Please wait and try again.";
  } else if (status === 400) {
    message = "Invalid request. Please check your message.";
  } else if (status === 403) {
    message = "Gemini API access denied. Check your API key and permissions.";
  } else if (status === 404) {
    message = "Gemini model not found. Check the model name.";
  } else if (status >= 500) {
    message = "Gemini server error. Please try again.";
  }

  res.status(status).json({
    error: message,
    details: process.env.NODE_ENV === "development"
      ? error.message
      : undefined
  });
}
