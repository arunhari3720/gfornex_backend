
const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

const LOGO_URL =
  "https://res.cloudinary.com/t8rmmuib/image/upload/v1796910512/fornex-logo-original-colours-transparent.png";

const BRAND_COLOR = "#1769E0";

const emailLayout = (content) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Gfornex Technologies</title>
</head>
<body style="margin:0;padding:0;background:#f3f6fb;font-family:Arial,Helvetica,sans-serif;color:#1e293b;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f6fb;padding:35px 12px;">
    <tr>
      <td align="center">

        <table width="100%" cellpadding="0" cellspacing="0"
          style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5eaf2;">

          <tr>
            <td align="center" style="padding:28px 20px;border-bottom:1px solid #edf1f7;">
              <img
                src="${LOGO_URL}"
                alt="Gfornex Technologies"
                width="190"
                style="display:block;max-width:190px;height:auto;"
              />
            </td>
          </tr>

          ${content}

          <tr>
            <td align="center" style="padding:22px 20px;background:#f8faff;border-top:1px solid #edf1f7;">
              <p style="margin:0 0 7px;font-size:13px;color:#64748b;">
                © ${new Date().getFullYear()} Gfornex Technologies
              </p>
              <p style="margin:0;font-size:12px;color:#94a3b8;">
                Building Digital Experiences That Matter.
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;

const sendBrevoEmail = async (payload) => {
  const response = await fetch(
    "https://api.brevo.com/v3/smtp/email",
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": process.env.BREVO_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error("Brevo Error:", result);
    throw new Error("Email delivery failed");
  }

  return result;
};

// ADMIN EMAIL TEMPLATE
const adminEmailTemplate = ({
  name,
  email,
  services,
  message,
}) => {
  const serviceRows = services
    .map(
      (service) => `
        <span style="display:inline-block;background:#eaf2ff;color:#1769e0;padding:8px 12px;border-radius:6px;font-size:13px;margin:4px 4px 4px 0;">
          ${escapeHtml(service)}
        </span>
      `
    )
    .join("");

  const content = `
    <tr>
      <td style="padding:32px 28px;">
        <div style="font-size:12px;font-weight:bold;color:#1769e0;letter-spacing:1px;">
          NEW WEBSITE ENQUIRY
        </div>

        <h2 style="margin:12px 0;color:#172554;font-size:25px;">
          New Project Enquiry Received
        </h2>

        <p style="font-size:14px;line-height:1.7;color:#64748b;">
          A new customer has submitted an enquiry through the Gfornex Technologies website.
        </p>

        <div style="margin-top:25px;padding:20px;background:#f8faff;border:1px solid #e5edfa;border-radius:10px;">
          <p style="margin:0 0 14px;font-size:13px;color:#64748b;">CUSTOMER DETAILS</p>

          <p style="margin:0 0 12px;font-size:14px;">
            <strong style="color:#334155;">Name:</strong>
            ${escapeHtml(name)}
          </p>

          <p style="margin:0;font-size:14px;">
            <strong style="color:#334155;">Email:</strong>
            <a href="mailto:${escapeHtml(email)}" style="color:#1769e0;text-decoration:none;">
              ${escapeHtml(email)}
            </a>
          </p>
        </div>

        <div style="margin-top:24px;">
          <h3 style="font-size:15px;color:#172554;">Interested Services</h3>
          <div>${serviceRows}</div>
        </div>

        <div style="margin-top:24px;">
          <h3 style="font-size:15px;color:#172554;">Customer Message</h3>
          <div style="padding:17px;background:#f8faff;border-left:4px solid #1769e0;border-radius:5px;font-size:14px;line-height:1.8;color:#475569;white-space:pre-wrap;">
            ${escapeHtml(message)}
          </div>
        </div>

        <div style="margin-top:28px;text-align:center;">
          <a href="mailto:${escapeHtml(email)}"
             style="display:inline-block;background:#1769e0;color:#ffffff;text-decoration:none;padding:13px 25px;border-radius:7px;font-size:14px;font-weight:bold;">
            Reply to Customer
          </a>
        </div>
      </td>
    </tr>
  `;

  return emailLayout(content);
};

// CUSTOMER CONFIRMATION TEMPLATE
const customerEmailTemplate = ({
  name,
  services,
  message,
}) => {
  const serviceRows = services
    .map(
      (service) => `
        <li style="padding:5px 0;color:#475569;font-size:14px;">
          ${escapeHtml(service)}
        </li>
      `
    )
    .join("");

  const content = `
    <tr>
      <td style="padding:35px 28px;">

        <div style="text-align:center;">
          <div style="display:inline-block;background:#eaf2ff;color:#1769e0;padding:9px 17px;border-radius:30px;font-size:12px;font-weight:bold;">
            ENQUIRY RECEIVED
          </div>

          <h2 style="margin:20px 0 10px;color:#172554;font-size:27px;">
            Thank You, ${escapeHtml(name)}!
          </h2>

          <p style="margin:0;color:#64748b;font-size:15px;line-height:1.8;">
            We've successfully received your enquiry.
            Thank you for considering Gfornex Technologies.
          </p>
        </div>

        <div style="margin-top:30px;padding:22px;background:#f8faff;border:1px solid #e5edfa;border-radius:10px;">
          <h3 style="margin:0 0 15px;color:#172554;font-size:16px;">
            Your Enquiry Summary
          </h3>

          <p style="margin:0 0 10px;color:#64748b;font-size:13px;">
            SERVICES YOU SELECTED
          </p>

          <ul style="margin:0;padding-left:20px;">
            ${serviceRows}
          </ul>

          <div style="margin-top:20px;">
            <p style="margin:0 0 8px;color:#64748b;font-size:13px;">
              YOUR MESSAGE
            </p>

            <p style="margin:0;color:#475569;font-size:14px;line-height:1.8;white-space:pre-wrap;">
              ${escapeHtml(message)}
            </p>
          </div>
        </div>

        <div style="margin-top:28px;text-align:center;">
          <p style="font-size:14px;line-height:1.8;color:#64748b;">
            Our team will review your enquiry and get back to you.
            If you have any additional information, you can reply directly to this email.
          </p>

          <a href="mailto:${escapeHtml(process.env.RECEIVER_EMAIL)}"
             style="display:inline-block;margin-top:12px;background:#1769e0;color:#ffffff;text-decoration:none;padding:13px 25px;border-radius:7px;font-size:14px;font-weight:bold;">
            Contact Our Team
          </a>
        </div>

      </td>
    </tr>
  `;

  return emailLayout(content);
};

// MAIN CONTACT CONTROLLER
const sendContactEnquiry = async (req, res) => {
  try {
    const { name, email, services, message } = req.body;

    if (
      !name?.trim() ||
      !email?.trim() ||
      !Array.isArray(services) ||
      services.length === 0 ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanMessage = message.trim();
    const cleanServices = services
      .filter((service) => typeof service === "string")
      .map((service) => service.trim())
      .filter(Boolean);

    if (!cleanServices.length) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one service.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (
      !process.env.BREVO_API_KEY ||
      !process.env.BREVO_SENDER_EMAIL ||
      !process.env.RECEIVER_EMAIL
    ) {
      console.error("Missing Brevo environment variables");

      return res.status(500).json({
        success: false,
        message: "Email service is not configured.",
      });
    }

    const sender = {
      name: "Gfornex Technologies",
      email: process.env.BREVO_SENDER_EMAIL,
    };

    // Send admin notification first.
    await sendBrevoEmail({
      sender,
      to: [
        {
          email: process.env.RECEIVER_EMAIL,
          name: "Gfornex Technologies",
        },
      ],
      cc: [
  {
    email: "gfornex.official@gmail.com",
    name: "Gfornex Technologies",
  },
],
      replyTo: {
        email: cleanEmail,
        name: cleanName,
      },
      subject: `New Project Enquiry - ${cleanName}`,
      htmlContent: adminEmailTemplate({
        name: cleanName,
        email: cleanEmail,
        services: cleanServices,
        message: cleanMessage,
      }),
      textContent: [
        "New Project Enquiry",
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Services: ${cleanServices.join(", ")}`,
        `Message: ${cleanMessage}`,
      ].join("\n"),
    });

    // Send customer confirmation separately.
    let confirmationEmailSent = false;

    try {
      await sendBrevoEmail({
        sender,
        to: [
          {
            email: cleanEmail,
            name: cleanName,
          },
        ],
        subject: "We Received Your Enquiry - Gfornex Technologies",
        htmlContent: customerEmailTemplate({
          name: cleanName,
          services: cleanServices,
          message: cleanMessage,
        }),
        textContent: [
          `Hi ${cleanName},`,
          "Thank you for contacting Gfornex Technologies.",
          "We have successfully received your enquiry.",
          `Services: ${cleanServices.join(", ")}`,
          `Your message: ${cleanMessage}`,
          "Our team will review your enquiry and get back to you.",
        ].join("\n"),
      });

      confirmationEmailSent = true;
    } catch (customerEmailError) {
      console.error(
        "Customer confirmation email failed:",
        customerEmailError.message
      );
    }

    return res.status(200).json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
      confirmationEmailSent,
    });

  } catch (error) {
    console.error("Contact Enquiry Error:", error.message);

    return res.status(502).json({
      success: false,
      message: "Unable to submit your enquiry. Please try again.",
    });
  }
};

module.exports = {
  sendContactEnquiry,
};
