"""The HTML for both emails. Change text and colours here."""
from datetime import datetime
from html import escape
from zoneinfo import ZoneInfo


def mark(text):
    return f'<b style="background:#e0f5fd;color:#05648f;padding:1px 5px;border-radius:4px">{text}</b>'


def row(label, value):
    return (f'<tr><td style="padding:6px 12px 6px 0;color:#6b7280;vertical-align:top">{label}</td>'
            f'<td style="padding:6px 0;color:#111827">{value}</td></tr>')


def admin_html(a):
    when = datetime.now(ZoneInfo("Asia/Kolkata")).strftime("%d %b %Y, %I:%M %p")
    message = escape(a["message"]).replace("\n", "<br>") or "-"
    return f"""<div style="font-family:Arial,sans-serif;font-size:14px">
    <h2 style="margin:0 0 12px;color:#e5202f">New project application</h2>
    <table style="border-collapse:collapse">
      {row("Name", escape(a["name"]))}{row("Phone (OTP verified)", "+91 " + a["phone"])}
      {row("Email", escape(a["email"]))}{row("Organisation", escape(a["organisation"]) or "-")}
      {row("Joining as", escape(a["role"]))}{row("Message", message)}
      {row("Received", when + " IST")}
    </table></div>"""


def user_html(a, website_url):
    return f"""<div style="background:#f2f7fa;padding:24px 10px;font-family:Arial,sans-serif;color:#1f2937">
    <table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;border-collapse:separate;border-top:6px solid #0ea5e9">
      <tr><td align="center" style="padding:24px 24px 6px">
        <img src="cid:cvlogo" width="96" alt="CV ENGINE" style="display:block;border:0">
        <div style="font-size:22px;font-weight:bold;color:#0b6fa4;margin-top:6px">CV ENGINE</div>
        <div style="font-size:13px;color:#6b7280">Smart heart care</div>
      </td></tr>
      <tr><td style="padding:14px 28px 28px;font-size:15px;line-height:1.7">
        <h2 style="margin:0 0 12px;font-size:21px">Thanks for your interest, {escape(a["name"])}! 🎉</h2>
        <p>We've received your request to join the {mark("CVengine HeartMonitor")} project.</p>
        <div style="margin:18px 0;padding:14px 16px;background:#effaff;border-left:4px solid #0ea5e9;border-radius:8px">
          <b style="color:#0b6fa4">What happens next?</b><br>
          {mark("Our team will contact you soon")} to discuss how you would like to contribute.<br>
          We usually reach out by {mark("phone or email")}, so please keep an eye on your inbox.<br>
          Your ideas and skills can help us make {mark("heart care smarter")} and more accessible.<br>
          We are excited to have you with us on this journey!
        </div>
        <table style="border-collapse:collapse;width:100%">
          {row("Joining as", mark(escape(a["role"])))}{row("Phone", "+91 " + a["phone"])}{row("Email", escape(a["email"]))}
        </table>
        <p>If any detail is wrong, {mark("just reply to this email")}.</p>
        <p style="text-align:center;margin:24px 0 8px">
          <a href="{website_url}" style="display:inline-block;background:#0b84c6;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 26px;border-radius:30px">Visit CV ENGINE →</a>
        </p>
        <p style="margin:22px 0 0">Regards,<br><b>Team CV ENGINE</b></p>
      </td></tr>
    </table></div>"""
