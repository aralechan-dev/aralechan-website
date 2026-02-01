export { renderers } from '../../renderers.mjs';

const zohoConfig = {
  CLIENT_ID: process.env.ZOHO_CLIENT_ID || "1000.I4Z9FJRRZMX7F2P8IE7REPNYAVFZUS",
  CLIENT_SECRET: process.env.ZOHO_CLIENT_SECRET || "98aea3d3324d5272b90e1821bb7a5806a2763dddb4",
  OAUTH_TOKEN: process.env.ZOHO_OAUTH_TOKEN || "e7278d11b56d5475ec8c07f75b1269a0127a3f6e60",
  EMAIL: process.env.ZOHO_EMAIL || "signup@aralechan.com",
  BASE_URL: "https://mail.zoho.com/api/accounts"
};
async function sendEmailViaZoho(to, subject, body, fromEmail = zohoConfig.EMAIL) {
  try {
    const accountId = "716403000000000";
    const response = await fetch(
      `${zohoConfig.BASE_URL}/${accountId}/messages`,
      {
        method: "POST",
        headers: {
          "Authorization": `Zoho-oauthtoken ${zohoConfig.OAUTH_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fromAddress: fromEmail,
          toAddress: to,
          subject,
          textBody: body,
          htmlBody: `<p>${body.replace(/\n/g, "<br>")}</p>`
        })
      }
    );
    if (!response.ok) {
      const error = await response.text();
      return {
        success: false,
        error: `Zoho API error: ${response.status} - ${error}`
      };
    }
    const data = await response.json();
    return {
      success: true,
      messageId: data.data?.messageId
    };
  } catch (error) {
    return {
      success: false,
      error: `Failed to send email: ${error}`
    };
  }
}

const POST = async ({ request }) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }
  try {
    const formData = await request.json();
    const { name, email, subject, message } = formData;
    if (!name || !email || !subject || !message) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    const emailBody = `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
    `.trim();
    const result = await sendEmailViaZoho(
      "signup@aralechan.com",
      `Contact Form: ${subject}`,
      emailBody
    );
    if (!result.success) {
      return new Response(
        JSON.stringify({ error: result.error || "Failed to send email" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
    return new Response(
      JSON.stringify({
        success: true,
        message: "Email sent successfully",
        messageId: result.messageId
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
