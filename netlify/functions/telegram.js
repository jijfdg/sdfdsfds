exports.handler = async (event) => {
  try {
    const data = JSON.parse(event.body || "{}");

    const text =
      "NEW APPLICATION\n\n" +
      "Email: " + (data.email || "") + "\n" +
      "First Name: " + (data.firstName || "") + "\n" +
      "Last Name: " + (data.lastName || "") + "\n" +
      "Country: " + (data.country || "") + "\n" +
      "Address: " + (data.address || "") + "\n" +
      "City: " + (data.city || "") + "\n" +
      "State: " + (data.state || "") + "\n" +
      "Postal: " + (data.postal || "");

    await fetch(
      "https://api.telegram.org/bot" +
      process.env.TELEGRAM_BOT_TOKEN +
      "/sendMessage",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: text
        })
      }
    );

    return {
      statusCode: 200,
      body: "OK"
    };

  } catch (err) {
    return {
      statusCode: 500,
      body: err.toString()
    };
  }
};