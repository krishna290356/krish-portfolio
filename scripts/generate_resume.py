from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas


out = Path(__file__).resolve().parents[1] / "public" / "resume.pdf"
c = canvas.Canvas(str(out), pagesize=A4)
width, height = A4

c.setFillColorRGB(0.012, 0.027, 0.071)
c.rect(0, 0, width, height, fill=1, stroke=0)
c.setFillColorRGB(0.145, 0.388, 0.922)
c.rect(0, height - 86, width, 86, fill=1, stroke=0)

c.setFillColorRGB(1, 1, 1)
c.setFont("Helvetica-Bold", 28)
c.drawString(54, height - 54, "Krishna")
c.setFont("Helvetica", 13)
c.drawString(54, height - 104, "Full-stack developer and product builder")

c.setFont("Helvetica-Bold", 14)
c.drawString(54, height - 154, "Focus")
c.setFont("Helvetica", 11)
c.drawString(54, height - 176, "SaaS products, AI tools, business platforms, frontend design, backend engineering")

c.setFont("Helvetica-Bold", 14)
c.drawString(54, height - 226, "Featured Projects")
c.setFont("Helvetica", 11)
lines = [
    "Quotexa - Interior estimation OS for BOQs, quotations, and PDFs",
    "TradeCatchr - AI-assisted market research and signal pipeline",
    "NovaChat AI - Persistent AI chat app with auth, history, dashboard, and exports",
    "Green Freight Carrier - Business platform for logistics visibility",
]
for index, line in enumerate(lines):
    c.drawString(54, height - 250 - index * 22, line)

c.setFont("Helvetica-Bold", 14)
c.drawString(54, height - 370, "Stack")
c.setFont("Helvetica", 11)
c.drawString(54, height - 394, "Next.js, React, TypeScript, Tailwind CSS, Python, FastAPI, PostgreSQL, Supabase")

c.setFont("Helvetica-Bold", 14)
c.drawString(54, height - 444, "Location")
c.setFont("Helvetica", 11)
c.drawString(54, height - 468, "Bengaluru, India")

c.setFillColorRGB(0.72, 0.72, 0.72)
c.setFont("Helvetica", 9)
c.drawString(54, 54, "Placeholder resume generated for the KRISH.DEV portfolio. Replace with the final resume when ready.")
c.save()

print(out)
