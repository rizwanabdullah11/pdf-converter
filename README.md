# PDFCraft - Professional PDF Tools

A comprehensive Next.js application providing professional PDF tools for modern workflows. Built with React, TypeScript, and pdf-lib for client-side PDF processing.

## 🚀 Features

### PDF Organization Tools
- **Merge PDF** - Combine multiple PDFs in your desired order
- **Split PDF** - Separate pages into individual PDF files
- **Rotate PDF** - Rotate pages 90°, 180°, or 270°

### PDF Optimization Tools
- **Compress PDF** - Reduce file size with customizable compression levels
- **OCR PDF** - Convert scanned documents to searchable text

### PDF Conversion Tools
- **PDF to Word** - Convert PDFs to editable DOC/DOCX documents
- **PDF to Excel** - Extract data into Excel spreadsheets
- **PDF to PowerPoint** - Convert to PPT/PPTX presentations
- **PDF to JPG/PNG** - Convert pages to image files
- **Word to PDF** - Convert DOC/DOCX files to PDF

### PDF Editing Tools
- **Edit PDF** - Add text, images, shapes, and annotations
- **Add Watermark** - Stamp text or images with customizable opacity
- **Compare PDF** - Side-by-side document comparison

### PDF Security Tools
- **Protect PDF** - Add password protection and encryption
- **Unlock PDF** - Remove password restrictions
- **Sign PDF** - Add digital signatures (draw, type, or upload)

## 🛠️ Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **PDF Processing**: pdf-lib for client-side PDF manipulation
- **File Handling**: react-dropzone for drag-and-drop uploads
- **Icons**: Lucide React
- **Utilities**: file-saver, jszip

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/rizwanabdullah11/pdf-converter.git
cd pdf-converter
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
app/
├── component/           # Reusable UI components
│   ├── FileUpload.jsx   # Drag-and-drop file upload
│   ├── ProcessingStatus.jsx # Processing status indicator
│   ├── ToolCard.jsx     # Tool display cards
│   └── ...
├── constant/            # Application constants
│   ├── colors.js        # Color palette
│   └── tools.js         # PDF tools configuration
├── features/            # Individual PDF tool pages
│   ├── compress-pdf/
│   ├── merge-pdf/
│   ├── split-pdf/
│   └── ...
├── lib/                 # Utility libraries
│   └── pdfUtils.js      # PDF processing utilities
└── ...
```

## 🎨 Design System

The application uses a consistent design system with:
- **Primary Color**: Blue (#2563eb)
- **Typography**: Inter font family
- **Components**: Reusable, accessible UI components
- **Responsive**: Mobile-first design approach

## 🔧 PDF Processing

All PDF processing is done client-side using pdf-lib, ensuring:
- **Privacy**: Files never leave your device
- **Speed**: No server round-trips required
- **Reliability**: Works offline
- **Security**: No data transmission to external servers

## 📱 Features Overview

### File Upload
- Drag-and-drop interface
- File type validation
- Size limit enforcement
- Multiple file support where applicable

### Processing Status
- Real-time progress indicators
- Success/error handling
- Download management
- Reset functionality

### Tool Categories
- **Organize PDF**: Merge, Split, Rotate
- **Optimize PDF**: Compress, OCR
- **Convert PDF**: To/from various formats
- **Edit PDF**: Text, images, annotations
- **PDF Security**: Protect, unlock, sign

## 🚀 Deployment

The application can be deployed to any platform that supports Next.js:

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Other Platforms
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [pdf-lib](https://pdf-lib.js.org/) for PDF manipulation
- [Lucide](https://lucide.dev/) for beautiful icons
- [Next.js](https://nextjs.org/) for the React framework
- [Tailwind CSS](https://tailwindcss.com/) for styling utilities

## 📞 Support

For support, email support@pdfcraft.com or create an issue on GitHub.

---

Built with ❤️ by the PDFCraft Team