import { jsPDF } from "jspdf";

// Generates a simple landscape certificate PDF client-side and triggers a
// download. No server round-trip needed since all the data (name, course,
// date) is already available on the My Learning page.
export const generateCertificate = ({ studentName, courseTitle }) => {
  const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Border
  doc.setDrawColor(57, 73, 222); // primary-600
  doc.setLineWidth(6);
  doc.rect(24, 24, pageWidth - 48, pageHeight - 48);
  doc.setLineWidth(1);
  doc.rect(36, 36, pageWidth - 72, pageHeight - 72);

  // Brand
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(57, 73, 222);
  doc.text("AchieverPath", pageWidth / 2, 100, { align: "center" });

  // Heading
  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.setTextColor(90, 90, 90);
  doc.text("CERTIFICATE OF COMPLETION", pageWidth / 2, 140, { align: "center" });

  // Divider
  doc.setDrawColor(245, 164, 18); // accent-500
  doc.setLineWidth(2);
  doc.line(pageWidth / 2 - 60, 155, pageWidth / 2 + 60, 155);

  // Body text
  doc.setFontSize(12);
  doc.setTextColor(60, 60, 60);
  doc.text("This certifies that", pageWidth / 2, 200, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.setTextColor(20, 24, 60);
  doc.text(studentName, pageWidth / 2, 240, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(60, 60, 60);
  doc.text("has successfully completed the course", pageWidth / 2, 275, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(57, 73, 222);
  doc.text(courseTitle, pageWidth / 2, 305, { align: "center" });

  const dateStr = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(90, 90, 90);
  doc.text(`Issued on ${dateStr}`, pageWidth / 2, pageHeight - 80, { align: "center" });

  doc.save(`AchieverPath-Certificate-${courseTitle.replace(/\s+/g, "-")}.pdf`);
};
