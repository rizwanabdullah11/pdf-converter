// PDF tools configuration with Lucide React icons
export const TOOL_CATEGORIES = {
  ALL: 'All',
  ORGANIZE: 'Organize PDF',
  OPTIMIZE: 'Optimize PDF', 
  CONVERT: 'Convert PDF',
  EDIT: 'Edit PDF',
  SECURITY: 'PDF Security'
};

export const PDF_TOOLS = [
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    description: 'Combine PDFs in the order you want with the easiest PDF merger available.',
    icon: 'Combine',
    category: TOOL_CATEGORIES.ORGANIZE,
    isNew: false
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    description: 'Separate one page or a whole set for easy conversion into independent PDF files.',
    icon: 'Scissors',
    category: TOOL_CATEGORIES.ORGANIZE,
    isNew: false
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    description: 'Reduce file size while optimizing for maximal PDF quality.',
    icon: 'Archive',
    category: TOOL_CATEGORIES.OPTIMIZE,
    isNew: false
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    description: 'Easily convert your PDF files into easy to edit DOC and DOCX documents.',
    icon: 'FileText',
    category: TOOL_CATEGORIES.CONVERT,
    isNew: false
  },
  {
    id: 'pdf-to-powerpoint',
    name: 'PDF to PowerPoint',
    description: 'Turn your PDF files into easy to edit PPT and PPTX slideshows.',
    icon: 'Presentation',
    category: TOOL_CATEGORIES.CONVERT,
    isNew: false
  },
  {
    id: 'pdf-to-excel',
    name: 'PDF to Excel',
    description: 'Pull data straight from PDFs into Excel spreadsheets in a few short seconds.',
    icon: 'Table',
    category: TOOL_CATEGORIES.CONVERT,
    isNew: false
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    description: 'Make DOC and DOCX files easy to read by converting them to PDF.',
    icon: 'FileType',
    category: TOOL_CATEGORIES.CONVERT,
    isNew: false
  },
  {
    id: 'edit-pdf',
    name: 'Edit PDF',
    description: 'Add text, images, shapes or freehand annotations to a PDF document.',
    icon: 'Edit',
    category: TOOL_CATEGORIES.EDIT,
    isNew: true
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    description: 'Convert each PDF page into a JPG or extract all images contained in a PDF.',
    icon: 'Image',
    category: TOOL_CATEGORIES.CONVERT,
    isNew: false
  },
  {
    id: 'sign-pdf',
    name: 'Sign PDF',
    description: 'Sign yourself or request electronic signatures from others.',
    icon: 'PenTool',
    category: TOOL_CATEGORIES.SECURITY,
    isNew: false
  },
  {
    id: 'watermark',
    name: 'Watermark',
    description: 'Stamp an image or text over your PDF in seconds.',
    icon: 'Droplets',
    category: TOOL_CATEGORIES.EDIT,
    isNew: false
  },
  {
    id: 'unlock-pdf',
    name: 'Unlock PDF',
    description: 'Remove PDF password security, giving you the freedom to use your PDFs.',
    icon: 'Unlock',
    category: TOOL_CATEGORIES.SECURITY,
    isNew: false
  },
  {
    id: 'protect-pdf',
    name: 'Protect PDF',
    description: 'Protect PDF files with a password. Encrypt PDF documents.',
    icon: 'Lock',
    category: TOOL_CATEGORIES.SECURITY,
    isNew: false
  },
  {
    id: 'rotate-pdf',
    name: 'Rotate PDF',
    description: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!',
    icon: 'RotateCw',
    category: TOOL_CATEGORIES.EDIT,
    isNew: false
  },
  {
    id: 'ocr-pdf',
    name: 'OCR PDF',
    description: 'Easily convert scanned PDF into searchable and selectable documents.',
    icon: 'ScanText',
    category: TOOL_CATEGORIES.OPTIMIZE,
    isNew: false
  },
  {
    id: 'compare-pdf',
    name: 'Compare PDF',
    description: 'Show a side-by-side document comparison and easily spot changes.',
    icon: 'GitCompare',
    category: TOOL_CATEGORIES.EDIT,
    isNew: true
  }
];