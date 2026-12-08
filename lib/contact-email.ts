interface ContactEmail {
  firstName: string
  name: string
  email: string
  phone: string
  message: string
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!)
}

/** Table layout and inline styles keep the notification readable in email clients. */
export function renderContactEmail({ firstName, name, email, phone, message }: ContactEmail) {
  const fullName = `${firstName} ${name}`
  const safeName = escapeHtml(fullName)
  const safeEmail = escapeHtml(email)
  const safePhone = escapeHtml(phone || "Non renseigné")
  const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, "<br />")
  const replyUrl = escapeHtml(`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Re: Votre message à Dié Niang")}`)

  return {
    text: `Nouveau message du portfolio de Dié Niang\n\nPrénom : ${firstName}\nNom : ${name}\nE-mail : ${email}\nTéléphone : ${phone || "Non renseigné"}\n\n${message}\n\nRépondez directement à cet e-mail pour contacter ${fullName}.`,
    html: `<!doctype html>
<html lang="fr">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Nouveau message — Dié Niang</title></head>
<body style="margin:0;padding:0;background-color:#f3f5fa;color:#24283e;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${safeName} vous a écrit depuis votre portfolio.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f5fa">
    <tr><td align="center" style="padding:32px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
        <tr><td bgcolor="#111318" style="padding:26px 28px;border-radius:16px 16px 0 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td width="84" valign="middle"><img src="cid:dn-logo" width="64" height="64" alt="DN" style="display:block;border:0;width:64px;height:64px;color:#ffffff;font-size:24px;" /></td>
              <td valign="middle"><p style="margin:0;color:#ffffff;font-size:22px;font-weight:bold;letter-spacing:-0.5px;">Dié Niang<span style="color:#46b9dd;">.</span></p><p style="margin:7px 0 0;color:#b4bacc;font-size:12px;line-height:18px;">Développeuse Full Stack · Web &amp; Mobile</p></td>
            </tr>
          </table>
        </td></tr>
        <tr><td height="4" bgcolor="#5266d8" style="height:4px;font-size:0;line-height:0;background-image:linear-gradient(90deg,#6854d9,#397bd7,#139dbb);">&nbsp;</td></tr>
        <tr><td bgcolor="#ffffff" style="padding:30px 28px 14px;">
          <p style="margin:0 0 14px;color:#5261c9;font-size:11px;line-height:16px;font-weight:bold;letter-spacing:2px;">NOUVEAU CONTACT</p>
          <h1 style="margin:0;color:#20263b;font-size:28px;line-height:36px;font-weight:bold;letter-spacing:-0.7px;">Un nouveau message pour vous.</h1>
          <p style="margin:12px 0 0;color:#6b7289;font-size:14px;line-height:23px;">Une personne souhaite échanger avec vous depuis votre portfolio.</p>
        </td></tr>
        <tr><td bgcolor="#ffffff" style="padding:12px 28px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f5f6fc" style="border:1px solid #e7eaf3;border-radius:10px;">
            <tr><td style="padding:18px 20px 12px;word-break:break-word;">
              <p style="margin:0 0 6px;color:#757d94;font-size:10px;font-weight:bold;letter-spacing:1.5px;">DE LA PART DE</p>
              <p style="margin:0;color:#24283e;font-size:16px;line-height:24px;font-weight:bold;">${safeName}</p>
            </td></tr>
            <tr><td style="padding:0 20px 18px;word-break:break-word;">
              <a href="${replyUrl}" style="color:#4263c8;font-size:14px;line-height:22px;text-decoration:none;">${safeEmail}</a>
              <p style="margin:8px 0 0;color:#343b52;font-size:14px;line-height:22px;">Téléphone : ${safePhone}</p>
            </td></tr>
          </table>
        </td></tr>
        <tr><td bgcolor="#ffffff" style="padding:16px 28px 28px;">
          <p style="margin:0 0 12px;color:#757d94;font-size:10px;line-height:16px;font-weight:bold;letter-spacing:1.5px;">SON MESSAGE</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr><td style="padding:4px 0 4px 18px;border-left:3px solid #6573dd;color:#343b52;font-size:15px;line-height:26px;word-break:break-word;overflow-wrap:anywhere;">${safeMessage}</td></tr>
          </table>
        </td></tr>
        <tr><td bgcolor="#ffffff" style="padding:0 28px 30px;border-radius:0 0 16px 16px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            <tr><td bgcolor="#475fc5" style="border-radius:7px;background-image:linear-gradient(100deg,#6052cf,#197fa8);"><a href="${replyUrl}" style="display:inline-block;padding:15px 23px;border:1px solid #475fc5;border-radius:7px;color:#ffffff;font-size:14px;font-weight:bold;line-height:20px;text-decoration:none;">Répondre au message&nbsp; &#8594;</a></td></tr>
          </table>
          <p style="margin:16px 0 0;color:#82889b;font-size:12px;line-height:19px;">Vous pouvez aussi utiliser le bouton « Répondre » de votre messagerie.</p>
        </td></tr>
        <tr><td align="center" style="padding:23px 20px 0;color:#848b9f;font-size:11px;line-height:19px;">Portfolio de Dié Niang<br />Un projet, une idée, une nouvelle conversation.</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
  }
}
