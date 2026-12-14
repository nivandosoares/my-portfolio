"use client"

import { useState } from "react"
import { Download } from "lucide-react"
import { education, introduction, personal, projects, work } from "@/lib/portfolio-data"

export default function PdfButton() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  async function download() {
    setBusy(true)
    setError("")
    try {
      const { jsPDF } = await import("jspdf")
      const pdf = new jsPDF({ format: "a4", unit: "mm" })
      pdf.setProperties({ title: "Nivando Soares | Portfolio Brief", author: personal.name })
      let y = 18
      const left = 16
      function line(text: string, size = 10.5, bold = false) {
        pdf.setFont("helvetica", bold ? "bold" : "normal")
        pdf.setFontSize(size)
        const lines: string[] = pdf.splitTextToSize(text, 178)
        const step = size >= 18 ? 8 : 5
        if (y + lines.length * step > 277) {
          pdf.addPage()
          y = 18
        }
        for (const part of lines) {
          pdf.text(part, left, y)
          y += step
        }
      }
      line(personal.name, 23, true)
      line(personal.title, 13, true)
      line(personal.email + " | linkedin.com/in/nivando | github.com/nivandosoares", 9)
      y += 3
      line(introduction)
      y += 5
      line("SELECTED WORK", 11, true)
      for (const project of projects) {
        if (y > 253) { pdf.addPage(); y = 18 }
        line(project.title + " | " + project.label, 11, true)
        line(project.description + " " + project.evidence)
        y += 3
      }
      line("EXPERIENCE", 11, true)
      for (const entry of work) line(entry.title + ": " + entry.detail)
      y += 5
      line(education)
      pdf.save("nivando-soares-portfolio-brief.pdf")
    } catch {
      setError("PDF unavailable. You can still print this page.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="relative">
      <button type="button" disabled={busy} onClick={download} className="inline-flex items-center gap-2 rounded-md border border-[#425b64] px-3 py-2 text-sm hover:border-[#9ae6ba] disabled:opacity-60">
        <Download size={15} aria-hidden />{busy ? "Preparing PDF" : "PDF brief"}
      </button>
      {error && <p role="status" className="absolute right-0 z-10 mt-2 w-48 rounded border border-[#425b64] bg-[#141f27] p-2 text-xs">{error}</p>}
    </div>
  )
}
