import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const reportingService = {
  generatePDF: async (elementId: string, filename: string) => {
    const element = document.getElementById(elementId);
    if (!element) return;

    // Temporarily add a class to the element to optimize for PDF
    element.classList.add('pdf-export-mode');

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#f8fafc', // slate-50
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${filename}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      element.classList.remove('pdf-export-mode');
    }
  },

  scheduleEmail: async (config: {
    email: string;
    frequency: 'Daily' | 'Weekly' | 'Monthly';
    reportType: 'Executive Summary' | 'Full Technical' | 'Compliance Only';
    time: string;
  }) => {
    // Mock API call
    console.log('Scheduling email report:', config);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: `Report scheduled for ${config.email}` });
      }, 1000);
    });
  }
};
