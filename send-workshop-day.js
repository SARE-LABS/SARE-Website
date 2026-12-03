// require("dotenv").config({ path: ".env.local" });
// const fs = require("fs");
// const path = require("path");
// const nodemailer = require("nodemailer");

// // ==========================================
// // ⚙️ EXECUTION CONFIGURATION & SAFETY
// // ==========================================
// // By default, this script runs in PREVIEW mode to prevent accidental email blasts.
// // - To preview in browser: run `node send-workshop-day.js` (generates email-preview.html)
// // - To inspect sheet & count recipients: run `node send-workshop-day.js --dry-run`
// // - To send a single test email: run `node send-workshop-day.js --test your-email@example.com`
// // - To send to ALL registered participants: run `node send-workshop-day.js --send`
// const isSendMode = process.argv.includes("--send");
// const isDryRunMode = process.argv.includes("--dry-run");
// const testArgIndex = process.argv.indexOf("--test");
// const testRecipient =
//   testArgIndex !== -1 ? process.argv[testArgIndex + 1] : null;

// // 📋 GOOGLE SHEET & LINKS CONFIGURATION
// const SPREADSHEET_ID =
//   process.env.GOOGLE_SHEET_ID || "1F3HKH4LuQYnxomz4TgZJ_aLc-HH9cdi7JFscnHakaeU";

// // Target sheet range
// const RANGE = process.env.GOOGLE_SHEET_RANGE || "'thegrandfinale'!A:F";

// const REGISTRATION_LINK =
//   process.env.REGISTRATION_LINK || "https://sarengineers.com/thegrandfinale";
// const WHATSAPP_LINK =
//   process.env.WHATSAPP_LINK ||
//   "https://chat.whatsapp.com/J90Z22acjjK6MWWX8KPCaP";
// const CALENDAR_LINK =
//   process.env.CALENDAR_LINK || "https://calendar.app.google/4dRGyvSUPPgvhMpAA";

// // IMAGE CONFIGURATION & ASSETS

// const EMAIL_IMAGES = {
//   FUN_EVENT: {
//     cid: "fun_event",
//     label: "GRAND FINALE",
//     filename: "email-cover.png",
//     localPath: path.join(
//       __dirname,
//       "public",
//       "images",
//       "email",
//       "email-cover.png"
//     ),
//     previewUrl: "public/images/email/email-cover.png",
//     envUrl: process.env.EMAIL_FUN_EVENT_IMAGE || "https://iili.io/ntjCydl.png",
//     extraStyle: "border: 1px solid #e2e8f0;",
//   },
//   PEACE_CLUB: {
//     cid: "peace_club",
//     label: "PEACE CLUB OF NIGERIA",
//     filename: "PEACE CLUB OF NIGERIA.PNG",
//     localPath: path.join(
//       __dirname,
//       "public",
//       "images",
//       "email",
//       "PEACE CLUB OF NIGERIA.PNG"
//     ),
//     previewUrl: "public/images/email/PEACE%20CLUB%20OF%20NIGERIA.PNG",
//     envUrl: process.env.EMAIL_PEACE_CLUB_IMAGE || "https://iili.io/ny9SkAl.png",
//     extraStyle: "border: 1px solid #e2e8f0;",
//   },
//   HEAT_WAVE: {
//     cid: "heat_wave",
//     label: "THERMOMETER / HEAT WAVE GRAPHIC",
//     filename: "el-nino.png",
//     localPath: path.join(__dirname, "public", "images", "email", "el-nino.png"),
//     previewUrl: "public/images/email/el-nino.png",
//     envUrl: process.env.EMAIL_HEAT_IMAGE || "https://iili.io/np0xhx9.md.png",
//     extraStyle: "border: 1px solid #e2e8f0;",
//   },
//   MEKAMON_ROBOT: {
//     cid: "mekamon_robot",
//     label: "MEKAMON ROBOT",
//     filename: "Mekamon Robot.png",
//     localPath: path.join(__dirname, "public", "images", "email", "Mekamon.png"),
//     previewUrl: "public/images/email/Mekamon%20Robot.png",
//     envUrl: process.env.EMAIL_MEKAMON_IMAGE || "https://iili.io/nbY5hDg.png",
//     extraStyle: "border: 1px solid #e2e8f0;",
//   },
//   PROTOTYPE_BUILDER: {
//     cid: "prototype_builder",
//     label: "PROTOTYPE BUILDER / PROJECTS",
//     filename: "Prototype Builder.png",
//     localPath: path.join(
//       __dirname,
//       "public",
//       "images",
//       "email",
//       "Prototype.png"
//     ),
//     previewUrl: "public/images/email/Prototype%20Builder.png",
//     envUrl: process.env.EMAIL_PROTOTYPE_IMAGE || "https://iili.io/nbY5wxa.png",
//     extraStyle: "border: 1px solid #e2e8f0;",
//   },
//   GRAND_BUILD: {
//     cid: "grand_build",
//     label: "THE GRAND BUILD",
//     filename: "The Grand Build.png",
//     localPath: path.join(
//       __dirname,
//       "public",
//       "images",
//       "email",
//       "The Grand Build.png"
//     ),
//     previewUrl: "public/images/email/The%20Grand%20Build.png",
//     envUrl:
//       process.env.EMAIL_GRAND_BUILD_IMAGE || "https://iili.io/ntjnfqb.png",
//     extraStyle: "border: 1px solid #e2e8f0;",
//   },
//   HERO_POSTER: {
//     cid: "hero_poster",
//     label: "GRAND FINALE POSTER",
//     filename: "email-cover.png",
//     localPath: path.join(
//       __dirname,
//       "public",
//       "images",
//       "email",
//       "email-cover.png"
//     ),
//     previewUrl: "public/images/email/email-cover.png",
//     envUrl: process.env.EMAIL_HERO_IMAGE || "https://iili.io/ntjCydl.png",
//     extraStyle:
//       "border: 1px solid rgba(56, 189, 248, 0.35); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);",
//   },
//   ORDER_OF_PROGRAMME: {
//     cid: "order_of_programme",
//     label: "ORDER OF PROGRAMME",
//     filename: "OoP.PNG",
//     localPath: path.join(__dirname, "public", "images", "email", "OoP.PNG"),
//     previewUrl: "public/images/email/OoP.PNG",
//     envUrl: process.env.EMAIL_HERO_IMAGE || "https://iili.io/o9ILAl9.png",
//     extraStyle:
//       "border: 1px solid rgba(56, 189, 248, 0.35); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);",
//   },
//   SPEAKER_JOHN_KEHINDE: {
//     cid: "speaker_john_kehinde",
//     label: "SPEAKER — JOHN KEHINDE",
//     filename: "Keynote Speaker.png",
//     localPath: path.join(
//       __dirname,
//       "public",
//       "images",
//       "email",
//       "Keynote Speaker.png"
//     ),
//     previewUrl: "public/images/email/Keynote%20Speaker.png",
//     envUrl: process.env.EMAIL_SPEAKER_IMAGE || "https://iili.io/ntjnJm7.png",
//     extraStyle: "border: 1px solid #e2e8f0;",
//   },
//   GAMES: {
//     cid: "games",
//     label: "GAMES & INTERACTION",
//     filename: "Games.png",
//     localPath: path.join(__dirname, "public", "images", "email", "Games.png"),
//     previewUrl: "public/images/email/Games.png",
//     envUrl: process.env.EMAIL_GAMES_IMAGE || "https://iili.io/ntjCMfj.png",
//     extraStyle: "border: 1px solid #e2e8f0;",
//   },
//   AWARDS: {
//     cid: "awards",
//     label: "AWARDS & CELEBRATION",
//     filename: "Awards & Celebration.png",
//     localPath: path.join(
//       __dirname,
//       "public",
//       "images",
//       "email",
//       "Awards & Celebration.png"
//     ),
//     previewUrl: "public/images/email/Awards%20%26%20Celebration.png",
//     envUrl: process.env.EMAIL_AWARDS_IMAGE || "https://iili.io/ntjnBrx.png",
//     extraStyle: "border: 1px solid #e2e8f0;",
//   },
//   SHERIFF_ADESOKAN: {
//     cid: "sheriff_adesokan",
//     label: "SHERIFF ADESOKAN",
//     filename: "Build Instructor.png",
//     localPath: path.join(
//       __dirname,
//       "public",
//       "images",
//       "email",
//       "Build Instructor.png"
//     ),
//     previewUrl: "public/images/email/Build%20Instructor.png",
//     envUrl: process.env.EMAIL_SHERIFF_IMAGE || "https://iili.io/ntjnzmP.png",
//     extraStyle: "border: 1px solid #bae6fd;",
//   },
// };

// // Helper to get image attachments for nodemailer when sending
// function getEmailAttachments() {
//   const attachments = [];
//   for (const key of Object.keys(EMAIL_IMAGES)) {
//     const img = EMAIL_IMAGES[key];
//     // If no hosted URL is specified in env, use local file as CID attachment
//     if (!img.envUrl && fs.existsSync(img.localPath)) {
//       attachments.push({
//         filename: img.filename,
//         path: img.localPath,
//         cid: img.cid,
//       });
//     }
//   }
//   return attachments;
// }

// // NODEMAILER TRANSPORTER SETUP
// const transporter = nodemailer.createTransport({
//   service: "Gmail",
//   auth: {
//     user: process.env.MY_GMAIL_USER,
//     pass: process.env.GMAIL_APP_PASSWORD,
//   },
// });

// // GOOGLE SHEETS AUTH SETUP
// function getGoogleAuth() {
//   const { google } = require("googleapis");
//   const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
//   const auth = new google.auth.GoogleAuth({
//     credentials: {
//       type: process.env.GOOGLE_TYPE || "service_account",
//       project_id: process.env.GOOGLE_PROJECT_ID,
//       private_key_id: process.env.GOOGLE_PRIVATE_KEY_ID,
//       private_key: privateKey,
//       client_email: process.env.GOOGLE_CLIENT_EMAIL,
//       client_id: process.env.GOOGLE_CLIENT_ID,
//     },
//     scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
//   });
//   return { google, auth };
// }

// const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// // EMAIL HTML TEMPLATE GENERATOR
// function generateEmailHtml({ fullName, forEmailSend = false }) {
//   const firstName = fullName ? fullName.trim().split(" ")[0] : "Builder";
//   const subject = "Tomorrow is The Grand Finale — CTRL LABS 2026";

//   // Helper for rendering image banners cleanly
//   const renderBanner = (imgKey, label) => {
//     const img = EMAIL_IMAGES[imgKey];
//     if (!img) return "";

//     let src = "";
//     if (forEmailSend) {
//       if (img.envUrl && img.envUrl.trim().length > 0) {
//         src = img.envUrl.trim();
//       } else if (fs.existsSync(img.localPath)) {
//         src = `cid:${img.cid}`;
//       }
//     } else {
//       if (img.envUrl && img.envUrl.trim().length > 0) {
//         src = img.envUrl.trim();
//       } else if (fs.existsSync(img.localPath)) {
//         src = img.previewUrl;
//       }
//     }

//     if (src) {
//       return `
//         <div style="margin: 0 0 16px 0;">
//           <img src="${src}" alt="${label}" style="width: 100%; max-width: 536px; height: auto; border-radius: 8px; display: block; border: 1px solid #e2e8f0; ${img.extraStyle || ""}" />
//         </div>
//       `;
//     }

//     // In preview mode, render a clean styled placeholder box if image asset isn't added yet
//     if (!forEmailSend) {
//       return `
//         <div style="margin: 0 0 16px 0; padding: 28px 16px; background-color: #f8fafc; border: 2px dashed #cbd5e1; border-radius: 8px; text-align: center;">
//           <div style="font-size: 13px; font-weight: 700; color: #475569; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 4px;">
//             [IMAGE: ${label}]
//           </div>
//           <div style="font-size: 11.5px; color: #94a3b8;">
//             Set env or place file in public/images/email/
//           </div>
//         </div>
//       `;
//     }

//     return "";
//   };

//   const htmlContent = `
// <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>${subject}</title>
//   <!--[if mso]>
//   <style type="text/css">
//     body, table, td, p, a { font-family: -apple-system, BlinkMacSystemFont, Arial, sans-serif !important; }
//   </style>
//   <![endif]-->
// </head>
// <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; -webkit-font-smoothing: antialiased;">

//   <!-- PREHEADER -->
//   <div style="display: none; font-size: 1px; color: #f8fafc; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">
//     Tomorrow is the day. After all the robots, the builds, the speakers and everything else — the Grand Finale is here.
//   </div>

//   <!-- EMAIL OUTER CONTAINER -->
//   <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f8fafc; width: 100%; padding: 48px 12px;">
//     <tr>
//       <td align="center">

//         <!-- EDITORIAL CARD -->
//         <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 560px; background-color: #ffffff; border-radius: 8px; border: 1px solid #e2e8f0;">
//           <tr>
//             <td style="padding: 40px 36px 44px 36px;">

//               <!-- GREETING -->
//               <p style="font-size: 16px; line-height: 1.7; color: #334155; margin: 0 0 20px 0;">
//                 Hey ${firstName},
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 16px 0;">
//                 I hope you’ve been reading my emails.
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 20px 0;">
//                 Because after all the robots, the builds, the speakers, the heat warnings, the Mekamons and everything else we’ve been teasing...
//               </p>

//               <!-- HERO HEADLINE -->
//               <h1 style="margin: 0 0 16px 0; font-size: 26px; font-weight: 800; color: #0f172a; letter-spacing: -0.6px; line-height: 1.25;">
//                 TOMORROW.
//               </h1>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 20px 0;">
//                 Tomorrow is the day.
//               </p>

//               <!-- IMAGE 1: HERO POSTER -->
//               ${renderBanner("HERO_POSTER", "Grand Finale")}

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 14px 0;">
//                 For the past few weeks, we’ve been telling you what to expect.
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 24px 0;">
//                 Now, there’s nothing left to tease.<br>
//                 You just have to show up.
//               </p>

//               <h2 style="margin: 0 0 16px 0; font-size: 16px; font-weight: 800; color: #0f172a; letter-spacing: 0.2px; text-transform: uppercase;">
//                 HERE’S WHAT YOUR SATURDAY LOOKS LIKE
//               </h2>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 8px 0;">
//                 <strong>Keynote &amp; Conversations</strong><br>
//                 Hear from people building, creating and shaping the world around technology.
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 8px 0;">
//                 <strong>Robotics &amp; The Grand Build</strong><br>
//                 Get hands-on, work with your team and build something.
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 8px 0;">
//                 <strong>Mekamon Robots</strong><br>
//                 See them. Interact with them. Play with them. And get a closer look at the engineering behind them.
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 8px 0;">
//                 <strong>Mindfulness &amp; Building</strong><br>
//                 A different kind of session for the people behind the builds.
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 8px 0;">
//                 <strong>Games, Activities &amp; More</strong><br>
//                 Because we didn’t plan for you to spend the entire day staring at a screen.
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 24px 0;">
//                 <strong>Celebration</strong><br>
//                 We’ll also take some time to celebrate the people who made CTRL LABS what it is today.
//               </p>

//               <!-- IMAGE 2: GRAND BUILD -->
//               ${renderBanner("GRAND_BUILD", "The Grand Build")}

//               <h2 style="margin: 28px 0 14px 0; font-size: 16px; font-weight: 800; color: #0f172a; letter-spacing: 0.2px; text-transform: uppercase;">
//                 A QUICK REMINDER BEFORE TOMORROW
//               </h2>

//               <!-- EVENT DETAILS -->
//               <p style="font-size: 16px; font-weight: 800; color: #0f172a; line-height: 1.6; margin: 0 0 24px 0;">
//                 NLNG, UNIVERSITY OF IBADAN<br>
//                 14 NOVEMBER 2026<br>
//                 10:00 AM PROMPT
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 4px 0;">
//                 Come early.
//               </p>
//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 4px 0;">
//                 Come ready to build.
//               </p>
//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 4px 0;">
//                 Come ready to meet people.
//               </p>
//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 20px 0;">
//                 And please, come with your energy.
//               </p>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 16px 0;">
//                 If you have a friend who still hasn’t registered, there’s technically still time.
//               </p>

//               <!-- INVITE A FRIEND BUTTON -->
//               <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 24px;">
//                 <tr>
//                   <td style="border-radius: 6px; background-color: #0f172a;">
//                     <a href="${REGISTRATION_LINK}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 13px 24px; font-size: 14px; font-weight: 700; color: #ffffff; text-decoration: none; border-radius: 6px; letter-spacing: 0.2px;">
//                       INVITE A FRIEND / REGISTER
//                     </a>
//                   </td>
//                 </tr>
//               </table>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 16px 0;">
//                 And if you’re already in the Grand Finale WhatsApp group, keep an eye out for updates there.
//               </p>

//               <!-- JOIN THE WHATSAPP GROUP BUTTON -->
//               <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 28px;">
//                 <tr>
//                   <td style="border-radius: 6px; background-color: #15803d;">
//                     <a href="${WHATSAPP_LINK}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 13px 24px; font-size: 14px; font-weight: 700; color: #ffffff; text-decoration: none; border-radius: 6px; letter-spacing: 0.2px;">
//                       JOIN THE WHATSAPP GROUP
//                     </a>
//                   </td>
//                 </tr>
//               </table>

//               <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 14px 0;">
//                 Tomorrow, the emails stop being previews.
//               </p>

//               <p style="font-size: 15px; font-weight: 700; color: #0f172a; margin: 0 0 20px 0;">
//                 Tomorrow, we build.
//               </p>

//               <p style="font-size: 15px; line-height: 1.6; color: #0f172a; font-weight: 700; margin: 0 0 4px 0;">
//                 See you at the Grand Finale.
//               </p>

//               <p style="font-size: 14.5px; font-weight: 600; color: #0f172a; margin: 0 0 32px 0;">
//                 Come Build. Come Vibe. Come CTRL the Future.
//               </p>

//               <!-- SIGN-OFF -->
//               <div style="border-top: 1px solid #f1f5f9; padding-top: 24px;">
//                 <p style="font-size: 14px; line-height: 1.6; color: #475569; margin: 0;">
//                   &mdash;<br>
//                   <strong style="color: #0f172a;">CTRL LABS</strong><br>
//                   Society of Agricultural Robotics Engineers
//                 </p>
//               </div>

//             </td>
//           </tr>

//           <!-- MINIMAL FOOTER -->
//           <tr>
//             <td style="background-color: #f8fafc; padding: 20px 36px; border-top: 1px solid #f1f5f9; border-radius: 0 0 8px 8px;">
//               <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
//                 <tr>
//                   <td style="font-size: 12.5px; color: #64748b;">
//                     Questions or directions?
//                     <a href="${WHATSAPP_LINK}" target="_blank" rel="noopener noreferrer" style="color: #0f172a; font-weight: 600; text-decoration: underline;">
//                       Join the WhatsApp Community
//                     </a>
//                   </td>
//                 </tr>
//                 <tr>
//                   <td style="font-size: 11px; color: #94a3b8; padding-top: 8px;">
//                     &copy; 2026 Society of Agricultural Robotics Engineers • CTRL LABS
//                   </td>
//                 </tr>
//               </table>
//             </td>
//           </tr>

//         </table>

//       </td>
//     </tr>
//   </table>

// </body>
// </html>
//   `;

//   return { subject, htmlContent };
// }

// // ==========================================
// // 🚀 MAIN EXECUTION CONTROLLER
// // ==========================================
// async function main() {
//   console.log("==================================================");
//   console.log("🚀 SARE / CTRL LABS - GRAND FINALE EMAIL DISPATCHER");
//   console.log("==================================================");

//   // 1. GENERATE PREVIEW HTML FILE ALWAYS
//   const sampleName = "Nurain Bamidele";
//   const { subject: previewSubject, htmlContent: previewHtml } =
//     generateEmailHtml({ fullName: sampleName });

//   const previewFilePath = path.join(__dirname, "email-preview.html");
//   fs.writeFileSync(previewFilePath, previewHtml, "utf8");
//   console.log(`\n📄 [PREVIEW READY] Rendered template saved to:`);
//   console.log(`   👉 ${previewFilePath}`);

//   // 2. CHECK IF USER WANTS TO SEND TEST EMAIL
//   if (testRecipient) {
//     console.log(
//       `\n🧪 [TEST SEND MODE] Sending 1 test email to: ${testRecipient}...`
//     );
//     try {
//       const { subject: testSubject, htmlContent: testHtml } = generateEmailHtml(
//         { fullName: "Nurain Bamidele", forEmailSend: true }
//       );
//       const attachments = getEmailAttachments();

//       await transporter.sendMail({
//         from: `"CTRL LABS • SARE" <${process.env.MY_GMAIL_USER}>`,
//         to: testRecipient,
//         subject: `[TEST] ${testSubject}`,
//         html: testHtml,
//         attachments: attachments,
//       });
//       console.log(`✅ Test email successfully delivered to: ${testRecipient}`);
//     } catch (err) {
//       console.error(`❌ Test send failed: ${err.message}`);
//     }
//     return;
//   }

//   // 3. DRY RUN MODE (TRIGGERED BY --dry-run)
//   if (isDryRunMode) {
//     console.log(
//       `\n🔍 [DRY RUN MODE ACTIVE] Inspecting Google Sheet (No emails will be sent)...`
//     );
//     try {
//       const { google, auth } = getGoogleAuth();
//       const sheets = google.sheets({ version: "v4", auth });

//       console.log(`🔄 Fetching registrants from Sheet: ${SPREADSHEET_ID}`);
//       console.log(`   Range: ${RANGE}`);

//       const response = await sheets.spreadsheets.values.get({
//         spreadsheetId: SPREADSHEET_ID,
//         range: RANGE,
//       });

//       const rows = response.data.values;
//       if (!rows || rows.length === 0) {
//         console.log("⚠️ No registrant rows found in the specified range.");
//         return;
//       }

//       const headerRow = rows[0].map((c) => String(c).toLowerCase().trim());
//       let nameIndex = headerRow.findIndex((h) => h.includes("name"));
//       let emailIndex = headerRow.findIndex((h) => h.includes("email"));

//       if (nameIndex === -1) nameIndex = 1;
//       if (emailIndex === -1) emailIndex = 2;

//       console.log(`\n📋 COLUMN MAPPING:`);
//       console.log(`   Headers: ${JSON.stringify(rows[0])}`);
//       console.log(
//         `   Name  -> Col ${nameIndex} ("${rows[0][nameIndex] || "Col " + nameIndex}")`
//       );
//       console.log(
//         `   Email -> Col ${emailIndex} ("${rows[0][emailIndex] || "Col " + emailIndex}")`
//       );

//       const validRecipients = [];
//       const duplicateEmails = [];
//       const invalidRows = [];
//       const seenEmails = new Set();

//       for (let i = 1; i < rows.length; i++) {
//         const row = rows[i];
//         const fullName = (row[nameIndex] || "").trim() || "Builder";
//         const email = (row[emailIndex] || "").trim();
//         const lowerEmail = email.toLowerCase();

//         if (!email || !email.includes("@")) {
//           invalidRows.push({ rowNumber: i + 1, data: row });
//           continue;
//         }

//         if (seenEmails.has(lowerEmail)) {
//           duplicateEmails.push({ rowNumber: i + 1, fullName, email });
//           continue;
//         }

//         seenEmails.add(lowerEmail);
//         validRecipients.push({ rowNumber: i + 1, fullName, email });
//       }

//       console.log(`\n📊 AUDIT SUMMARY:`);
//       console.log(`   Total rows in sheet (including header): ${rows.length}`);
//       console.log(
//         `   ✅ Valid unique recipients to receive email: ${validRecipients.length}`
//       );
//       console.log(`   ⚠️ Duplicates filtered out: ${duplicateEmails.length}`);
//       console.log(`   ⏭️ Invalid/blank email rows: ${invalidRows.length}`);

//       if (duplicateEmails.length > 0) {
//         console.log(
//           `\n👥 DUPLICATES PREVENTED (Will NOT receive multiple emails):`
//         );
//         duplicateEmails.forEach((d) => {
//           console.log(`   - Row ${d.rowNumber}: ${d.fullName} <${d.email}>`);
//         });
//       }

//       console.log(`\n👥 SAMPLE RECIPIENTS (First 5):`);
//       validRecipients.slice(0, 5).forEach((r, idx) => {
//         console.log(
//           `   ${idx + 1}. ${r.fullName} <${r.email}> (Row ${r.rowNumber})`
//         );
//       });

//       if (validRecipients.length > 5) {
//         console.log(`   ...`);
//         const last = validRecipients[validRecipients.length - 1];
//         console.log(
//           `   ${validRecipients.length}. ${last.fullName} <${last.email}> (Row ${last.rowNumber})`
//         );
//       }

//       console.log(`\n--------------------------------------------------`);
//       console.log(`✅ [READY FOR LIVE BLAST] All validations passed.`);
//       console.log(`When ready, run the live blast with:`);
//       console.log(`   node send-workshop-day.js --send`);
//       console.log(`--------------------------------------------------`);
//     } catch (dryRunError) {
//       console.error(
//         "❌ Fatal error during dry-run audit:",
//         dryRunError.message
//       );
//     }
//     return;
//   }

//   // 4. IF NOT EXPLICITLY IN --send MODE, STOP HERE (SAFETY GUARD)
//   if (!isSendMode) {
//     console.log(`\n🔒 [SAFETY GUARD ACTIVE] No emails were sent.`);
//     console.log(`--------------------------------------------------`);
//     console.log(`To inspect the email design:`);
//     console.log(`  1. Open 'email-preview.html' in your browser.`);
//     console.log(`  2. Verify all text, cards, and CTA buttons.`);
//     console.log(
//       `\nTo run a safe dry-run audit of your Google Sheet without sending:`
//     );
//     console.log(`  node send-workshop-day.js --dry-run`);
//     console.log(`\nTo test sending to yourself first:`);
//     console.log(`  node send-workshop-day.js --test your-email@example.com`);
//     console.log(
//       `\nWhen you are ready to send to ALL registrants on your sheet:`
//     );
//     console.log(`  node send-workshop-day.js --send`);
//     console.log(`--------------------------------------------------`);
//     return;
//   }

//   // 5. LIVE SEND MODE (TRIGGERED BY --send)
//   console.log(`\n⚠️  [LIVE SEND MODE ACTIVE] Preparing to blast emails...`);
//   try {
//     const { google, auth } = getGoogleAuth();
//     const sheets = google.sheets({ version: "v4", auth });

//     console.log(`🔄 Fetching registrants from Sheet: ${SPREADSHEET_ID}`);
//     console.log(`   Range: ${RANGE}`);

//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SPREADSHEET_ID,
//       range: RANGE,
//     });

//     const rows = response.data.values;
//     if (!rows || rows.length === 0) {
//       console.log("⚠️ No registrant rows found in the specified range.");
//       return;
//     }

//     // Auto-detect column headers if present
//     const headerRow = rows[0].map((c) => String(c).toLowerCase().trim());
//     let nameIndex = headerRow.findIndex((h) => h.includes("name"));
//     let emailIndex = headerRow.findIndex((h) => h.includes("email"));

//     // Default fallback indices if headers not detected
//     if (nameIndex === -1) nameIndex = 1; // Col B
//     if (emailIndex === -1) emailIndex = 2; // Col C

//     console.log(
//       `📊 Detected Column Mapping: Name -> Col ${nameIndex}, Email -> Col ${emailIndex}`
//     );
//     console.log(`👥 Total rows retrieved: ${rows.length} (including headers)`);

//     let sentCount = 0;
//     let duplicateCount = 0;
//     let skipCount = 0;
//     const seenEmails = new Set();
//     const attachments = getEmailAttachments();

//     // Start at i = 1 to skip header row
//     for (let i = 1; i < rows.length; i++) {
//       const row = rows[i];
//       const fullName = (row[nameIndex] || "").trim() || "Builder";
//       const email = (row[emailIndex] || "").trim();
//       const lowerEmail = email.toLowerCase();

//       if (!email || !email.includes("@")) {
//         console.log(`⏭️  Row ${i + 1}: Skipped (Invalid email: "${email}")`);
//         skipCount++;
//         continue;
//       }

//       if (seenEmails.has(lowerEmail)) {
//         console.log(`⏭️  Row ${i + 1}: Skipped (Duplicate email: "${email}")`);
//         duplicateCount++;
//         continue;
//       }

//       seenEmails.add(lowerEmail);

//       const { subject, htmlContent } = generateEmailHtml({
//         fullName,
//         forEmailSend: true,
//       });

//       try {
//         await transporter.sendMail({
//           from: `"CTRL LABS • SARE" <${process.env.MY_GMAIL_USER}>`,
//           to: email,
//           subject: subject,
//           html: htmlContent,
//           attachments: attachments,
//         });
//         sentCount++;
//         console.log(`✅ [${sentCount}] Sent to: ${fullName} <${email}>`);
//       } catch (sendError) {
//         console.error(`❌ Failed to send to ${email}: ${sendError.message}`);
//       }

//       // 1.2s delay between sends to respect Gmail rate limits
//       await sleep(1200);
//     }

//     console.log(`\n🎉 Blast complete!`);
//     console.log(`   Sent: ${sentCount}`);
//     console.log(`   Duplicates skipped: ${duplicateCount}`);
//     console.log(`   Invalid skipped: ${skipCount}`);
//   } catch (fatalError) {
//     console.error("❌ Fatal error during live dispatch:", fatalError);
//   }
// }

// main();

require("dotenv").config({ path: ".env.local" });
const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");

// ==========================================
// EXECUTION CONFIGURATION & SAFETY
// ==========================================
// By default, this script runs in PREVIEW mode to prevent accidental email blasts.
// - To preview in browser: run `node send-workshop-day.js` (generates email-preview.html)
// - To inspect sheet & count recipients: run `node send-workshop-day.js --dry-run`
// - To send a single test email: run `node send-workshop-day.js --test your-email@example.com`
// - To send to ALL registered participants: run `node send-workshop-day.js --send`
const isSendMode = process.argv.includes("--send");
const isDryRunMode = process.argv.includes("--dry-run");
const testArgIndex = process.argv.indexOf("--test");
const testRecipient =
  testArgIndex !== -1 ? process.argv[testArgIndex + 1] : null;

// GOOGLE SHEET & LINKS CONFIGURATION
const SPREADSHEET_ID =
  process.env.GOOGLE_SHEET_ID || "1F3HKH4LuQYnxomz4TgZJ_aLc-HH9cdi7JFscnHakaeU";

// Target sheet range
const RANGE = process.env.GOOGLE_SHEET_RANGE || "'thegrandfinale'!A:F";

const REGISTRATION_LINK =
  process.env.REGISTRATION_LINK || "https://sarengineers.com/thegrandfinale";
const WHATSAPP_LINK =
  process.env.WHATSAPP_LINK ||
  "https://chat.whatsapp.com/J90Z22acjjK6MWWX8KPCaP";
const CALENDAR_LINK =
  process.env.CALENDAR_LINK || "https://calendar.app.google/4dRGyvSUPPgvhMpAA";
const EVENT_PHOTOS_LINK =
  process.env.EVENT_PHOTOS_LINK ||
  "https://drive.google.com/drive/u/0/folders/1Q31LzfOae4cqGB1Xp_JvnX_CcD7kAjYi?usp=drive_link";

// IMAGE CONFIGURATION & ASSETS

const EMAIL_IMAGES = {
  FUN_EVENT: {
    cid: "fun_event",
    label: "GRAND FINALE",
    filename: "email-cover.png",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "email-cover.png"
    ),
    previewUrl: "public/images/email/email-cover.png",
    envUrl: process.env.EMAIL_FUN_EVENT_IMAGE || "https://iili.io/ntjCydl.png",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  PEACE_CLUB: {
    cid: "peace_club",
    label: "PEACE CLUB OF NIGERIA",
    filename: "PEACE CLUB OF NIGERIA.PNG",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "PEACE CLUB OF NIGERIA.PNG"
    ),
    previewUrl: "public/images/email/PEACE%20CLUB%20OF%20NIGERIA.PNG",
    envUrl: process.env.EMAIL_PEACE_CLUB_IMAGE || "https://iili.io/ny9SkAl.png",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  HEAT_WAVE: {
    cid: "heat_wave",
    label: "THERMOMETER / HEAT WAVE GRAPHIC",
    filename: "el-nino.png",
    localPath: path.join(__dirname, "public", "images", "email", "el-nino.png"),
    previewUrl: "public/images/email/el-nino.png",
    envUrl: process.env.EMAIL_HEAT_IMAGE || "https://iili.io/np0xhx9.md.png",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  MEKAMON_ROBOT: {
    cid: "mekamon_robot",
    label: "MEKAMON ROBOT",
    filename: "Mekamon Robot.jpg",
    localPath: path.join(__dirname, "public", "images", "email", "Mekamon.png"),
    previewUrl: "public/images/email/Mekamon%20Robot.png",
    envUrl: process.env.EMAIL_MEKAMON_IMAGE || "https://iili.io/onN9tNj.jpg",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  PROTOTYPE_BUILDER: {
    cid: "prototype_builder",
    label: "PROTOTYPE BUILDER / PROJECTS",
    filename: "Prototype Builder.png",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "Prototype.png"
    ),
    previewUrl: "public/images/email/Prototype%20Builder.png",
    envUrl: process.env.EMAIL_PROTOTYPE_IMAGE || "https://iili.io/nbY5wxa.png",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  GRAND_BUILD: {
    cid: "grand_build",
    label: "THE GRAND BUILD",
    filename: "The Grand Build.png",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "The Grand Build.png"
    ),
    previewUrl: "public/images/email/The%20Grand%20Build.png",
    envUrl:
      process.env.EMAIL_GRAND_BUILD_IMAGE || "https://iili.io/ntjnfqb.png",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  HERO_POSTER: {
    cid: "hero_poster",
    label: "GRAND FINALE POSTER",
    filename: "email-cover.png",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "email-cover.png"
    ),
    previewUrl: "public/images/email/email-cover.png",
    envUrl: process.env.EMAIL_HERO_IMAGE || "https://iili.io/ntjCydl.png",
    extraStyle:
      "border: 1px solid rgba(56, 189, 248, 0.35); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);",
  },
  ORDER_OF_PROGRAMME: {
    cid: "order_of_programme",
    label: "ORDER OF PROGRAMME",
    filename: "OoP.PNG",
    localPath: path.join(__dirname, "public", "images", "email", "OoP.PNG"),
    previewUrl: "public/images/email/OoP.PNG",
    envUrl: process.env.EMAIL_OOP_IMAGE || "https://iili.io/o9uxL4p.png",
    extraStyle:
      "border: 1px solid rgba(56, 189, 248, 0.35); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);",
  },
  SPEAKER_JOHN_KEHINDE: {
    cid: "speaker_john_kehinde",
    label: "SPEAKER - JOHN KEHINDE",
    filename: "Keynote Speaker.png",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "Keynote Speaker.png"
    ),
    previewUrl: "public/images/email/Keynote%20Speaker.png",
    envUrl: process.env.EMAIL_SPEAKER_IMAGE || "https://iili.io/ntjnJm7.png",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  GAMES: {
    cid: "games",
    label: "GAMES & INTERACTION",
    filename: "Games.png",
    localPath: path.join(__dirname, "public", "images", "email", "Games.png"),
    previewUrl: "public/images/email/Games.png",
    envUrl: process.env.EMAIL_GAMES_IMAGE || "https://iili.io/ntjCMfj.png",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  AWARDS: {
    cid: "awards",
    label: "AWARDS & CELEBRATION",
    filename: "Awards & Celebration.png",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "Awards & Celebration.png"
    ),
    previewUrl: "public/images/email/Awards%20%26%20Celebration.png",
    envUrl: process.env.EMAIL_AWARDS_IMAGE || "https://iili.io/ntjnBrx.png",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  SHERIFF_ADESOKAN: {
    cid: "sheriff_adesokan",
    label: "SHERIFF ADESOKAN",
    filename: "Build Instructor.png",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "Build Instructor.png"
    ),
    previewUrl: "public/images/email/Build%20Instructor.png",
    envUrl: process.env.EMAIL_SHERIFF_IMAGE || "https://iili.io/ntjnzmP.png",
    extraStyle: "border: 1px solid #bae6fd;",
  },
  FULL_GROUP_PHOTO: {
    cid: "full_group_photo",
    label: "FULL GROUP PHOTO",
    filename: "full-group-photo.jpg",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "full-group-photo.jpg"
    ),
    previewUrl: "public/images/email/full-group-photo.jpg",
    envUrl: process.env.EMAIL_FULL_GROUP_IMAGE || "https://iili.io/onwrtwu.jpg",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  DRONE: {
    cid: "drone",
    label: "DRONE",
    filename: "drone.jpg",
    localPath: path.join(__dirname, "public", "images", "email", "drone.jpg"),
    previewUrl: "public/images/email/drone.jpg",
    envUrl: process.env.EMAIL_DRONE_IMAGE || "https://iili.io/onwi6xe.jpg",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  BOMB_DISPOSAL_ROBOT: {
    cid: "bomb_disposal_robot",
    label: "BOMB DISPOSAL ROBOT",
    filename: "bomb-disposal-robot.jpg",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "bomb-disposal-robot.jpg"
    ),
    previewUrl: "public/images/email/bomb-disposal-robot.jpg",
    envUrl:
      process.env.EMAIL_BOMB_DISPOSAL_IMAGE || "https://iili.io/onwLITP.jpg",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  KEYNOTE_SPEAKER_COLLAGE: {
    cid: "keynote_speaker_collage",
    label: "KEYNOTE / SPEAKER / GRAND BUILD COLLAGE",
    filename: "keynote-speaker-collage.jpg",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "keynote-speaker-collage.jpg"
    ),
    previewUrl: "public/images/email/keynote-speaker-collage.jpg",
    envUrl:
      process.env.EMAIL_KEYNOTE_COLLAGE_IMAGE || "https://iili.io/onwQCVn.jpg",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
  BEST_EVENT_PHOTO: {
    cid: "best_event_photo",
    label: "BEST EVENT PHOTO",
    filename: "best-event-photo.jpg",
    localPath: path.join(
      __dirname,
      "public",
      "images",
      "email",
      "best-event-photo.jpg"
    ),
    previewUrl: "public/images/email/best-event-photo.jpg",
    envUrl: process.env.EMAIL_BEST_EVENT_IMAGE || "https://iili.io/onwQVRV.jpg",
    extraStyle: "border: 1px solid #e2e8f0;",
  },
};

// Helper to get image attachments for nodemailer when sending
function getEmailAttachments() {
  const attachments = [];
  for (const key of Object.keys(EMAIL_IMAGES)) {
    const img = EMAIL_IMAGES[key];
    // If no hosted URL is specified in env, use local file as CID attachment
    if (!img.envUrl && fs.existsSync(img.localPath)) {
      attachments.push({
        filename: img.filename,
        path: img.localPath,
        cid: img.cid,
      });
    }
  }
  return attachments;
}

// NODEMAILER TRANSPORTER SETUP
const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.MY_GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// GOOGLE SHEETS AUTH SETUP
function getGoogleAuth() {
  const { google } = require("googleapis");
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const auth = new google.auth.GoogleAuth({
    credentials: {
      type: process.env.GOOGLE_TYPE || "service_account",
      project_id: process.env.GOOGLE_PROJECT_ID,
      private_key_id: process.env.GOOGLE_PRIVATE_KEY_ID,
      private_key: privateKey,
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      client_id: process.env.GOOGLE_CLIENT_ID,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });
  return { google, auth };
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// EMAIL HTML TEMPLATE GENERATOR
function generateEmailHtml({ fullName, forEmailSend = false }) {
  const firstName = fullName ? fullName.trim().split(" ")[0] : "Builder";
  const subject = "The Grand Finale Was One for the Books - CTRL LABS 2026";

  // Helper for rendering image banners cleanly
  const renderBanner = (imgKey, label) => {
    const img = EMAIL_IMAGES[imgKey];
    if (!img) return "";

    let src = "";
    if (forEmailSend) {
      if (img.envUrl && img.envUrl.trim().length > 0) {
        src = img.envUrl.trim();
      } else if (fs.existsSync(img.localPath)) {
        src = `cid:${img.cid}`;
      }
    } else {
      if (img.envUrl && img.envUrl.trim().length > 0) {
        src = img.envUrl.trim();
      } else if (fs.existsSync(img.localPath)) {
        src = img.previewUrl;
      }
    }

    if (src) {
      return `
        <div style="margin: 0 0 16px 0;">
          <img src="${src}" alt="${label}" style="width: 100%; max-width: 100%; height: auto; border-radius: 8px; display: block; border: 1px solid #e2e8f0; ${img.extraStyle || ""}" />
        </div>
      `;
    }

    // In preview mode, render a clean styled placeholder box if image asset isn't added yet
    if (!forEmailSend) {
      return `
        <div style="margin: 0 0 16px 0; padding: 28px 16px; background-color: #f8fafc; border: 2px dashed #cbd5e1; border-radius: 8px; text-align: center;">
          <div style="font-size: 13px; font-weight: 700; color: #475569; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 4px;">
            [IMAGE: ${label}]
          </div>
          <div style="font-size: 11.5px; color: #94a3b8;">
            Set env or place file in public/images/email/
          </div>
        </div>
      `;
    }

    return "";
  };

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td, p, a { font-family: -apple-system, BlinkMacSystemFont, Arial, sans-serif !important; }
  </style>
  <![endif]-->
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; -webkit-font-smoothing: antialiased;">

  <!-- PREHEADER -->
  <div style="display: none; font-size: 1px; color: #f8fafc; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">
    On 14 November, we brought CTRL LABS to life at the NLNG, University of Ibadan.
  </div>

  <!-- EMAIL OUTER CONTAINER -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f8fafc; width: 100%; padding: 48px 12px;">
    <tr>
      <td align="center">

        <!--[if mso]>
        <table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" align="center">
        <tr>
        <td>
        <![endif]-->

        <!-- EDITORIAL CARD -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 640px; background-color: #ffffff; border-radius: 8px; border: 1px solid #e2e8f0;">
          <tr>
            <td style="padding: 40px 36px 44px 36px;">

              <!-- GREETING -->
              <p style="font-size: 16px; line-height: 1.7; color: #334155; margin: 0 0 20px 0;">
                Hey ${firstName},
              </p>

              <!-- HERO HEADLINE -->
              <h1 style="margin: 0 0 20px 0; font-size: 24px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px; line-height: 1.25;">
                THE GRAND FINALE WAS ONE FOR THE BOOKS.
              </h1>

              <!-- IMAGE 1: FULL GROUP PHOTO -->
              ${renderBanner("FULL_GROUP_PHOTO", "Full Group Photo")}

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 12px 0;">
                On 14 November, we brought CTRL LABS to life at the NLNG, University of Ibadan.
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 16px 0;">
                And what a day it was.
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 12px 0;">
                From the moment everyone walked in, it was a day of <strong style="color: #0f172a;">building, learning, playing, competing and connecting.</strong>
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 28px 0;">
                There was a lot happening in one room.
              </p>

              <!-- SECTION: THE ROBOTS -->
              <h2 style="margin: 0 0 16px 0; font-size: 16px; font-weight: 800; color: #0f172a; letter-spacing: 0.2px; text-transform: uppercase;">
                AND YES, THE ROBOTS WERE THERE.
              </h2>

              <!-- IMAGE 2: DRONE -->
              ${renderBanner("DRONE", "Drone")}

              <p style="font-size: 15px; font-weight: 700; color: #0f172a; margin: 0 0 20px 0;">
                A DRONE.
              </p>

              <!-- IMAGE 3: BOMB DISPOSAL ROBOT -->
              ${renderBanner("BOMB_DISPOSAL_ROBOT", "Bomb Disposal Robot")}

              <p style="font-size: 15px; font-weight: 700; color: #0f172a; margin: 0 0 20px 0;">
                A BOMB DISPOSAL ROBOT.
              </p>

              <!-- IMAGE 4: MEKAMON ROBOT -->
              ${renderBanner("MEKAMON_ROBOT", "Mekamon Robot")}

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 4px 0;">
                And, of course...
              </p>

              <p style="font-size: 15px; font-weight: 700; color: #0f172a; margin: 0 0 16px 0;">
                MEKAMON.
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 12px 0;">
                Through our partnership with Awarri, attendees got to interact with the Mekamon robots and get a closer look at the engineering behind them.
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 28px 0;">
                It was one of those moments where you could see the excitement on people's faces before they even started asking questions.
              </p>

              <!-- SECTION: ONLY PART OF IT -->
              <h2 style="margin: 0 0 16px 0; font-size: 16px; font-weight: 800; color: #0f172a; letter-spacing: 0.2px; text-transform: uppercase;">
                BUT THE ROBOTS WERE ONLY PART OF IT.
              </h2>

              <!-- IMAGE 5: KEYNOTE / SPEAKER / GRAND BUILD COLLAGE -->
              ${renderBanner("KEYNOTE_SPEAKER_COLLAGE", "Keynote / Speaker / Grand Build Collage")}

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 12px 0;">
                We had conversations around technology and product development, hands-on building, mindfulness and robotics, games, activities and a whole lot of people getting involved.
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 12px 0;">
                And somewhere in the middle of all that, we had the <strong style="color: #0f172a;">Grand Build.</strong>
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 12px 0;">
                People got to work together, get their hands dirty and actually build.
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 8px 0;">
                That is what CTRL LABS is about.
              </p>

              <p style="font-size: 15px; font-weight: 700; color: #0f172a; line-height: 1.6; margin: 0 0 28px 0;">
                Not just talking about technology. Actually getting your hands on it.
              </p>

              <!-- SECTION: PICTURES -->
              <h2 style="margin: 0 0 16px 0; font-size: 16px; font-weight: 800; color: #0f172a; letter-spacing: 0.2px; text-transform: uppercase;">
                NOW, LET'S TALK PICTURES.
              </h2>

              <!-- IMAGE 6: BEST EVENT PHOTO -->
              ${renderBanner("BEST_EVENT_PHOTO", "Best Event Photo")}

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 12px 0;">
                We know there are plenty of moments from the day that we couldn't possibly fit into one email.
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 12px 0;">
                So, we've put all the event pictures together.
              </p>

              <p style="font-size: 15px; font-weight: 700; color: #0f172a; margin: 0 0 20px 0;">
                Find yourself. Find your friends. Save your favourites.
              </p>

              <!-- VIEW ALL EVENT PHOTOS BUTTON -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 28px;">
                <tr>
                  <td style="border-radius: 6px; background-color: #0f172a;">
                    <a href="${EVENT_PHOTOS_LINK}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 13px 24px; font-size: 14px; font-weight: 700; color: #ffffff; text-decoration: none; border-radius: 6px; letter-spacing: 0.2px;">
                      VIEW ALL EVENT PHOTOS
                    </a>
                  </td>
                </tr>
              </table>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 12px 0;">
                Thank you to everyone who came out and made the Grand Finale what it was.
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 16px 0;">
                We hope you had as much fun as we did.
              </p>

              <p style="font-size: 15px; line-height: 1.75; color: #334155; margin: 0 0 8px 0;">
                And now that December is here...
              </p>

              <p style="font-size: 15px; font-weight: 700; color: #0f172a; margin: 0 0 20px 0;">
                We're already thinking about what's next.
              </p>

              <p style="font-size: 14.5px; font-weight: 600; color: #0f172a; margin: 0 0 32px 0;">
                Come Build. Come Vibe. Come CTRL the Future.
              </p>

              <!-- SIGN-OFF -->
              <div style="border-top: 1px solid #f1f5f9; padding-top: 24px;">
                <p style="font-size: 14px; line-height: 1.6; color: #475569; margin: 0;">
                  &mdash;<br>
                  <strong style="color: #0f172a;">CTRL LABS</strong><br>
                  Society of Agricultural Robotics Engineers
                </p>
              </div>

            </td>
          </tr>

          <!-- MINIMAL FOOTER -->
          <tr>
            <td style="background-color: #f8fafc; padding: 20px 36px; border-top: 1px solid #f1f5f9; border-radius: 0 0 8px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-size: 12.5px; color: #64748b;">
                    Questions or feedback?
                    <a href="${WHATSAPP_LINK}" target="_blank" rel="noopener noreferrer" style="color: #0f172a; font-weight: 600; text-decoration: underline;">
                      Join the WhatsApp Community
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="font-size: 11px; color: #94a3b8; padding-top: 8px;">
                    &copy; 2026 Society of Agricultural Robotics Engineers &bull; CTRL LABS
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>

        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->

      </td>
    </tr>
  </table>

</body>
</html>
  `;

  return { subject, htmlContent };
}

// ==========================================
// MAIN EXECUTION CONTROLLER
// ==========================================
async function main() {
  console.log("==================================================");
  console.log("SARE / CTRL LABS - GRAND FINALE EMAIL DISPATCHER");
  console.log("==================================================");

  // 1. GENERATE PREVIEW HTML FILE ALWAYS
  const sampleName = "Nurain Bamidele";
  const { subject: previewSubject, htmlContent: previewHtml } =
    generateEmailHtml({ fullName: sampleName });

  const previewFilePath = path.join(__dirname, "email-preview.html");
  fs.writeFileSync(previewFilePath, previewHtml, "utf8");
  console.log(`\n[PREVIEW READY] Rendered template saved to:`);
  console.log(`   ${previewFilePath}`);

  // 2. CHECK IF USER WANTS TO SEND TEST EMAIL
  if (testRecipient) {
    console.log(
      `\n[TEST SEND MODE] Sending 1 test email to: ${testRecipient}...`
    );
    try {
      const { subject: testSubject, htmlContent: testHtml } = generateEmailHtml(
        { fullName: "Nurain Bamidele", forEmailSend: true }
      );
      const attachments = getEmailAttachments();

      await transporter.sendMail({
        from: `"CTRL LABS | SARE" <${process.env.MY_GMAIL_USER}>`,
        to: testRecipient,
        subject: `[TEST] ${testSubject}`,
        html: testHtml,
        attachments: attachments,
      });
      console.log(`Test email successfully delivered to: ${testRecipient}`);
    } catch (err) {
      console.error(`Test send failed: ${err.message}`);
    }
    return;
  }

  // 3. DRY RUN MODE (TRIGGERED BY --dry-run)
  if (isDryRunMode) {
    console.log(
      `\n[DRY RUN MODE ACTIVE] Inspecting Google Sheet (No emails will be sent)...`
    );
    try {
      const { google, auth } = getGoogleAuth();
      const sheets = google.sheets({ version: "v4", auth });

      console.log(`Fetching registrants from Sheet: ${SPREADSHEET_ID}`);
      console.log(`   Range: ${RANGE}`);

      const response = await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: RANGE,
      });

      const rows = response.data.values;
      if (!rows || rows.length === 0) {
        console.log("No registrant rows found in the specified range.");
        return;
      }

      const headerRow = rows[0].map((c) => String(c).toLowerCase().trim());
      let nameIndex = headerRow.findIndex((h) => h.includes("name"));
      let emailIndex = headerRow.findIndex((h) => h.includes("email"));

      if (nameIndex === -1) nameIndex = 1;
      if (emailIndex === -1) emailIndex = 2;

      console.log(`\nCOLUMN MAPPING:`);
      console.log(`   Headers: ${JSON.stringify(rows[0])}`);
      console.log(
        `   Name  -> Col ${nameIndex} ("${rows[0][nameIndex] || "Col " + nameIndex}")`
      );
      console.log(
        `   Email -> Col ${emailIndex} ("${rows[0][emailIndex] || "Col " + emailIndex}")`
      );

      const validRecipients = [];
      const duplicateEmails = [];
      const invalidRows = [];
      const seenEmails = new Set();

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        const fullName = (row[nameIndex] || "").trim() || "Builder";
        const email = (row[emailIndex] || "").trim();
        const lowerEmail = email.toLowerCase();

        if (!email || !email.includes("@")) {
          invalidRows.push({ rowNumber: i + 1, data: row });
          continue;
        }

        if (seenEmails.has(lowerEmail)) {
          duplicateEmails.push({ rowNumber: i + 1, fullName, email });
          continue;
        }

        seenEmails.add(lowerEmail);
        validRecipients.push({ rowNumber: i + 1, fullName, email });
      }

      console.log(`\nAUDIT SUMMARY:`);
      console.log(`   Total rows in sheet (including header): ${rows.length}`);
      console.log(
        `   Valid unique recipients to receive email: ${validRecipients.length}`
      );
      console.log(`   Duplicates filtered out: ${duplicateEmails.length}`);
      console.log(`   Invalid/blank email rows: ${invalidRows.length}`);

      if (duplicateEmails.length > 0) {
        console.log(
          `\nDUPLICATES PREVENTED (Will NOT receive multiple emails):`
        );
        duplicateEmails.forEach((d) => {
          console.log(`   - Row ${d.rowNumber}: ${d.fullName} <${d.email}>`);
        });
      }

      console.log(`\nSAMPLE RECIPIENTS (First 5):`);
      validRecipients.slice(0, 5).forEach((r, idx) => {
        console.log(
          `   ${idx + 1}. ${r.fullName} <${r.email}> (Row ${r.rowNumber})`
        );
      });

      if (validRecipients.length > 5) {
        console.log(`   ...`);
        const last = validRecipients[validRecipients.length - 1];
        console.log(
          `   ${validRecipients.length}. ${last.fullName} <${last.email}> (Row ${last.rowNumber})`
        );
      }

      console.log(`\n--------------------------------------------------`);
      console.log(`[READY FOR LIVE BLAST] All validations passed.`);
      console.log(`When ready, run the live blast with:`);
      console.log(`   node send-workshop-day.js --send`);
      console.log(`--------------------------------------------------`);
    } catch (dryRunError) {
      console.error("Fatal error during dry-run audit:", dryRunError.message);
    }
    return;
  }

  // 4. IF NOT EXPLICITLY IN --send MODE, STOP HERE (SAFETY GUARD)
  if (!isSendMode) {
    console.log(`\n[SAFETY GUARD ACTIVE] No emails were sent.`);
    console.log(`--------------------------------------------------`);
    console.log(`To inspect the email design:`);
    console.log(`  1. Open 'email-preview.html' in your browser.`);
    console.log(`  2. Verify all text, cards, and CTA buttons.`);
    console.log(
      `\nTo run a safe dry-run audit of your Google Sheet without sending:`
    );
    console.log(`  node send-workshop-day.js --dry-run`);
    console.log(`\nTo test sending to yourself first:`);
    console.log(`  node send-workshop-day.js --test your-email@example.com`);
    console.log(
      `\nWhen you are ready to send to ALL registrants on your sheet:`
    );
    console.log(`  node send-workshop-day.js --send`);
    console.log(`--------------------------------------------------`);
    return;
  }

  // 5. LIVE SEND MODE (TRIGGERED BY --send)
  console.log(`\n[LIVE SEND MODE ACTIVE] Preparing to blast emails...`);
  try {
    const { google, auth } = getGoogleAuth();
    const sheets = google.sheets({ version: "v4", auth });

    console.log(`Fetching registrants from Sheet: ${SPREADSHEET_ID}`);
    console.log(`   Range: ${RANGE}`);

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: RANGE,
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      console.log("No registrant rows found in the specified range.");
      return;
    }

    // Auto-detect column headers if present
    const headerRow = rows[0].map((c) => String(c).toLowerCase().trim());
    let nameIndex = headerRow.findIndex((h) => h.includes("name"));
    let emailIndex = headerRow.findIndex((h) => h.includes("email"));

    // Default fallback indices if headers not detected
    if (nameIndex === -1) nameIndex = 1; // Col B
    if (emailIndex === -1) emailIndex = 2; // Col C

    console.log(
      `Detected Column Mapping: Name -> Col ${nameIndex}, Email -> Col ${emailIndex}`
    );
    console.log(`Total rows retrieved: ${rows.length} (including headers)`);

    let sentCount = 0;
    let duplicateCount = 0;
    let skipCount = 0;
    const seenEmails = new Set();
    const attachments = getEmailAttachments();

    // Start at i = 1 to skip header row
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const fullName = (row[nameIndex] || "").trim() || "Builder";
      const email = (row[emailIndex] || "").trim();
      const lowerEmail = email.toLowerCase();

      if (!email || !email.includes("@")) {
        console.log(`Row ${i + 1}: Skipped (Invalid email: "${email}")`);
        skipCount++;
        continue;
      }

      if (seenEmails.has(lowerEmail)) {
        console.log(`Row ${i + 1}: Skipped (Duplicate email: "${email}")`);
        duplicateCount++;
        continue;
      }

      seenEmails.add(lowerEmail);

      const { subject, htmlContent } = generateEmailHtml({
        fullName,
        forEmailSend: true,
      });

      try {
        await transporter.sendMail({
          from: `"CTRL LABS | SARE" <${process.env.MY_GMAIL_USER}>`,
          to: email,
          subject: subject,
          html: htmlContent,
          attachments: attachments,
        });
        sentCount++;
        console.log(`[${sentCount}] Sent to: ${fullName} <${email}>`);
      } catch (sendError) {
        console.error(`Failed to send to ${email}: ${sendError.message}`);
      }

      // 1.2s delay between sends to respect Gmail rate limits
      await sleep(1200);
    }

    console.log(`\nBlast complete!`);
    console.log(`   Sent: ${sentCount}`);
    console.log(`   Duplicates skipped: ${duplicateCount}`);
    console.log(`   Invalid skipped: ${skipCount}`);
  } catch (fatalError) {
    console.error("Fatal error during live dispatch:", fatalError);
  }
}

main();
