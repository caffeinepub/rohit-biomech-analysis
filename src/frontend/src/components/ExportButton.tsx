import { useState } from 'react';
import { Button } from './ui/button';
import { FileDown, Loader2 } from 'lucide-react';
import { generatePDF } from '@/utils/pdfGenerator';
import type { VideoAnalysis } from '@/backend';
import { toast } from 'sonner';

interface ExportButtonProps {
  analysis: VideoAnalysis;
}

export default function ExportButton({ analysis }: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const pdfBlob = await generatePDF(analysis);
      
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${analysis.metadata.title.replace(/\.[^/.]+$/, '')}-analysis.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success('PDF exported successfully!');
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button onClick={handleExport} disabled={isExporting} variant="outline">
      {isExporting ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          Exporting...
        </>
      ) : (
        <>
          <FileDown className="w-4 h-4 mr-2" />
          Export PDF
        </>
      )}
    </Button>
  );
}
