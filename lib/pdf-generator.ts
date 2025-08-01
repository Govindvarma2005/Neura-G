import jsPDF from "jspdf"
import html2canvas from "html2canvas"
import type { ResumeData } from "@/types/resume"

export const generateResumePDF = async (resumeData: ResumeData, elementId = "resume-preview") => {
  try {
    // Find the resume preview element
    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error("Resume preview element not found")
    }

    // Configure html2canvas options for better quality
    const canvas = await html2canvas(element, {
      scale: 2, // Higher resolution
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      width: element.scrollWidth,
      height: element.scrollHeight,
    })

    // Calculate PDF dimensions
    const imgWidth = 210 // A4 width in mm
    const pageHeight = 295 // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    let heightLeft = imgHeight

    // Create PDF
    const pdf = new jsPDF("p", "mm", "a4")
    let position = 0

    // Add first page
    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight

    // Add additional pages if content is longer
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      pdf.addPage()
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
    }

    // Generate filename
    const fileName = `${resumeData.personalInfo.fullName || "Resume"}_${new Date().toISOString().split("T")[0]}.pdf`

    // Download the PDF
    pdf.save(fileName)

    return { success: true, fileName }
  } catch (error) {
    console.error("PDF generation failed:", error)
    return { success: false, error: error.message }
  }
}

// Alternative method using react-pdf (more control but requires more setup)
export const generateReactPDF = async (resumeData: ResumeData) => {
  // This would use @react-pdf/renderer for more precise control
  // Implementation would go here for custom PDF layouts
}
