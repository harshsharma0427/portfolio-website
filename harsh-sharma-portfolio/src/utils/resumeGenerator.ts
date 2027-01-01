import { jsPDF } from 'jspdf';

export function generateResumePDF() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - (margin * 2);

  let y = 20;

  // 1. HEADER - HARSH SHARMA (Centered)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(23);
  doc.setTextColor('#000000');
  doc.text('HARSH SHARMA', 105, y, { align: 'center' });
  y += 6.5;

  // SUBTITLE (Centered)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor('#000000');
  doc.text('UI/UX DESIGNER', 105, y, { align: 'center' });
  y += 7.5;

  // CONTACT INFO BAR (Centered with custom vector icons)
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor('#000000');

  const phoneText = '+91 7015864011';
  const emailText = 'harshaharma41@gmail.com';
  const locationText = 'Bahadurgarh (Jhajjar)';

  // Calculate widths for precise centering
  const phoneWidth = doc.getTextWidth(phoneText);
  const emailWidth = doc.getTextWidth(emailText);
  const locationWidth = doc.getTextWidth(locationText);

  const phoneIconWidth = 2.2;
  const mailIconWidth = 4.0;
  const pinIconWidth = 4.0;
  const spacer = 1.5;

  const item1Width = phoneIconWidth + spacer + phoneWidth;
  const item2Width = mailIconWidth + spacer + emailWidth;
  const item3Width = pinIconWidth + spacer + locationWidth;

  const colGap = 8;
  const totalBarWidth = item1Width + colGap + item2Width + colGap + item3Width;
  const startX = 105 - (totalBarWidth / 2);

  // Draw Item 1: Phone
  const x1 = startX;
  doc.setDrawColor('#000000');
  doc.setLineWidth(0.3);
  // Phone Handset Icon
  doc.roundedRect(x1, y - 3.2, phoneIconWidth, 3.8, 0.4, 0.4, 'D');
  doc.line(x1 + 0.6, y - 2.8, x1 + 1.6, y - 2.8);
  doc.circle(x1 + 1.1, y - 0.6, 0.2, 'D');
  // Text
  doc.text(phoneText, x1 + phoneIconWidth + spacer, y);

  // Draw Item 2: Email
  const x2 = x1 + item1Width + colGap;
  // Mail Envelope Icon
  doc.rect(x2, y - 2.6, mailIconWidth, 2.8, 'D');
  doc.line(x2, y - 2.6, x2 + (mailIconWidth / 2), y - 1.2);
  doc.line(x2 + mailIconWidth, y - 2.6, x2 + (mailIconWidth / 2), y - 1.2);
  // Text (underlined for email)
  doc.text(emailText, x2 + mailIconWidth + spacer, y);
  const emailXStart = x2 + mailIconWidth + spacer;
  doc.line(emailXStart, y + 0.4, emailXStart + emailWidth, y + 0.4);

  // Draw Item 3: Location
  const x3 = x2 + item2Width + colGap;
  // Map Pin Icon
  doc.circle(x3 + 2, y - 2.0, 1.1, 'D');
  doc.line(x3 + 1.0, y - 1.5, x3 + 2.0, y - 0.2);
  doc.line(x3 + 3.0, y - 1.5, x3 + 2.0, y - 0.2);
  doc.circle(x3 + 2, y - 2.0, 0.35, 'FD');
  // Text
  doc.text(locationText, x3 + pinIconWidth + spacer, y);

  y += 5.5;

  // Divider Helper
  const drawDivider = (currentY: number) => {
    doc.setDrawColor('#000000');
    doc.setLineWidth(0.3);
    doc.line(margin, currentY, pageWidth - margin, currentY);
  };

  drawDivider(y);
  y += 5.5;

  // 2. ABOUT ME
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor('#000000');
  doc.text('ABOUT ME', margin, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor('#1f2937');
  const aboutMeText = 'I am a Product Design student with a strong interest in UI/UX design, user research, and digital product development. I enjoy creating clean, simple, and user-friendly designs that solve real user problems. My work focuses on understanding user needs, building clear user flows, designing wireframes, and converting ideas into high-fidelity prototypes. I am always open to learning new tools, improving my design process, and creating meaningful digital experiences.';
  
  const aboutLines = doc.splitTextToSize(aboutMeText, contentWidth);
  aboutLines.forEach((line: string) => {
    doc.text(line, margin, y);
    y += 4.2;
  });
  
  y += 1.5;
  drawDivider(y);
  y += 5.5;

  // 3. EDUCATION
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor('#000000');
  doc.text('EDUCATION', margin, y);
  y += 4.5;

  // Left & Right Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.0);
  doc.setTextColor('#000000');
  doc.text('Bechlor of Design - Product Design', margin, y);
  
  const eduDate = 'July 2022 - June 2026';
  const eduDateWidth = doc.getTextWidth(eduDate);
  doc.text(eduDate, pageWidth - margin - eduDateWidth, y);
  y += 4.2;

  // University details
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor('#374151');
  doc.text('Dada Lakhmi Chand State University of Performing and Visual Arts', margin, y);
  
  y += 6.0;
  drawDivider(y);
  y += 5.5;

  // 4. PROFESSIONAL EXPERIENCE
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor('#000000');
  doc.text('PROFESSIONAL EXPERIENCE', margin, y);
  y += 4.5;

  // Job 1
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.0);
  doc.setTextColor('#000000');
  doc.text('UI/UX Intern — PTWO Technologies Pvt. Ltd.', margin, y);
  
  const job1Date = 'Jan 2026 - April 2026';
  const job1DateWidth = doc.getTextWidth(job1Date);
  doc.text(job1Date, pageWidth - margin - job1DateWidth, y);
  y += 4.5;

  // Bullets Helper
  const addBulletPoint = (text: string) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor('#1f2937');
    doc.text('•', margin + 2, y);
    
    const lines = doc.splitTextToSize(text, contentWidth - 6);
    lines.forEach((line: string, index: number) => {
      doc.text(line, margin + 5, y);
      if (index < lines.length - 1) {
        y += 4.0;
      }
    });
    y += 4.2;
  };

  addBulletPoint('Worked on web and app-based UI/UX design projects.');
  addBulletPoint('Understood project requirements and converted them into simple design solutions.');
  addBulletPoint('Created wireframes, user flows, and high-fidelity screens using Figma.');
  addBulletPoint('Improved layouts by focusing on usability, spacing, visual hierarchy, and user experience.');
  addBulletPoint('Presented design ideas and made changes based on feedback.');

  y += 2.0;

  // Job 2
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.0);
  doc.setTextColor('#000000');
  doc.text('Product Designer Intern — Jindal Stainless Steel / Arttd’inox', margin, y);
  
  const job2Date = 'June 2025 - July 2025';
  const job2DateWidth = doc.getTextWidth(job2Date);
  doc.text(job2Date, pageWidth - margin - job2DateWidth, y);
  y += 4.5;

  addBulletPoint('Worked on product design concepts in a real industry environment.');
  addBulletPoint('Explored product forms, shapes, and visual design directions.');
  addBulletPoint('Studied user needs and product usability before developing concepts.');
  addBulletPoint('Created design ideas that balanced functionality, aesthetics, and user experience.');
  addBulletPoint('Learned how industrial design decisions are developed and refined professionally.');

  y += 1.5;
  drawDivider(y);
  y += 5.5;

  // 5. SKILLS (Clean 3-column Layout)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor('#000000');
  doc.text('SKILLS', margin, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor('#000000');

  const colWidth = contentWidth / 3;
  const rowHeight = 4.5;

  const col1 = ['UI/UX Design', 'User Research', 'Information Architecture'];
  const col2 = ['Interaction Design', 'Visual Design', 'Wireframing'];
  const col3 = ['Prototyping', 'App Design', 'Web Design'];

  for (let i = 0; i < 3; i++) {
    doc.text(col1[i], margin, y + (i * rowHeight));
    doc.text(col2[i], margin + colWidth, y + (i * rowHeight));
    doc.text(col3[i], margin + (colWidth * 2), y + (i * rowHeight));
  }
  
  y += (3 * rowHeight) + 1.5;
  drawDivider(y);
  y += 5.5;

  // 6. ADDITIONAL INFORMATION
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor('#000000');
  doc.text('ADDITIONAL INFORMATION', margin, y);
  y += 4.5;

  // Line 1: Languages
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor('#000000');
  doc.text('•', margin + 2, y);
  doc.setFont('helvetica', 'bold');
  doc.text('Languages:', margin + 5, y);
  const langLabelWidth = doc.getTextWidth('Languages:');
  doc.setFont('helvetica', 'normal');
  doc.setTextColor('#1f2937');
  doc.text(' English, Hindi', margin + 5 + langLabelWidth, y);
  y += 4.5;

  // Line 2: Certifications
  doc.setFont('helvetica', 'normal');
  doc.setTextColor('#000000');
  doc.text('•', margin + 2, y);
  doc.setFont('helvetica', 'bold');
  doc.text('Certifications:', margin + 5, y);
  const certLabelWidth = doc.getTextWidth('Certifications:');
  doc.setFont('helvetica', 'normal');
  doc.setTextColor('#1f2937');
  doc.text(' SWAYAM — User Interface Design', margin + 5 + certLabelWidth, y);
  y += 4.5;

  // Line 3: Other Links (Clickable links!)
  doc.setFont('helvetica', 'normal');
  doc.setTextColor('#000000');
  doc.text('•', margin + 2, y);
  doc.setFont('helvetica', 'bold');
  doc.text('Other Links:', margin + 5, y);
  
  let currentX = margin + 5 + doc.getTextWidth('Other Links: ');
  doc.setFont('helvetica', 'normal');
  doc.setTextColor('#1f2937');
  
  doc.text('Website link:- ', currentX, y);
  currentX += doc.getTextWidth('Website link:- ');

  // Link 1: View Website
  doc.setTextColor('#2563eb');
  doc.text('View Website', currentX, y);
  const w1 = doc.getTextWidth('View Website');
  doc.line(currentX, y + 0.4, currentX + w1, y + 0.4);
  doc.link(currentX, y - 2.8, w1, 3.8, { url: 'https://sole-search-one.vercel.app' });
  currentX += w1;

  doc.setTextColor('#1f2937');
  doc.text(', Portfolio Link:- ', currentX, y);
  currentX += doc.getTextWidth(', Portfolio Link:- ');

  // Link 2: View Website
  doc.setTextColor('#2563eb');
  doc.text('View Website', currentX, y);
  const w2 = doc.getTextWidth('View Website');
  doc.line(currentX, y + 0.4, currentX + w2, y + 0.4);
  doc.link(currentX, y - 2.8, w2, 3.8, { url: 'https://flash-space.vercel.app' });
  currentX += w2;

  doc.setTextColor('#1f2937');
  doc.text(', LinkedIn:- ', currentX, y);
  currentX += doc.getTextWidth(', LinkedIn:- ');

  // Link 3: View Profile
  doc.setTextColor('#2563eb');
  doc.text('View Profile', currentX, y);
  const w3 = doc.getTextWidth('View Profile');
  doc.line(currentX, y + 0.4, currentX + w3, y + 0.4);
  doc.link(currentX, y - 2.8, w3, 3.8, { url: 'https://linkedin.com' });

  // Save the PDF
  doc.save('Harsh_Sharma_Resume.pdf');
}
