export function createWelcomeEmailTemplate(name, clientURL) {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Welcome</title>
  </head>

  <body style="margin:0; padding:0; font-family:Inter,Segoe UI,Arial,sans-serif;">

    <div style="max-width:520px; margin:40px auto; background:#020617; border-radius:14px; overflow:hidden; border:1px solid rgba(255,255,255,0.05);">
      
      <!-- HEADER -->
      <div style="padding:28px; text-align:center; border-bottom:1px solid rgba(255,255,255,0.05);">
        <div style="width:50px; height:50px; margin:0 auto 12px; border-radius:50%; background:linear-gradient(135deg,#06b6d4,#0891b2); display:flex; align-items:center; justify-content:center; color:#fff; font-size:20px;">
          💬
        </div>
        <h2 style="color:#e2e8f0; margin:0; font-weight:500;">Welcome to Chatify</h2>
      </div>

      <!-- BODY -->
      <div style="padding:28px; color:#94a3b8; font-size:14px; line-height:1.6;">
        
        <p style="margin-top:0;">Hey <span style="color:#e2e8f0;">${name}</span>,</p>
        
        <p>
          Your account is ready. You can now start conversations, share messages,
          and stay connected in real-time.
        </p>

        <!-- CTA -->
        <div style="text-align:center; margin:26px 0;">
          <a href="${clientURL}" 
            style="display:inline-block; padding:10px 22px; background:#06b6d4; color:#fff; text-decoration:none; border-radius:8px; font-size:13px; font-weight:500;">
            Open Chatify
          </a>
        </div>

        <!-- FEATURES -->
        <div style="margin-top:20px;">
          <p style="margin-bottom:8px; color:#cbd5f5;">What you can do:</p>
          <ul style="padding-left:18px; margin:0;">
            <li>Chat instantly with contacts</li>
            <li>Share images and messages</li>
            <li>Stay online in real-time</li>
          </ul>
        </div>

      </div>

      <!-- FOOTER -->
      <div style="padding:16px; text-align:center; font-size:12px; color:#64748b; border-top:1px solid rgba(255,255,255,0.05);">
        <p style="margin:0;">© ${new Date().getFullYear()} Chatify</p>
      </div>

    </div>

  </body>
  </html>
  `;
}