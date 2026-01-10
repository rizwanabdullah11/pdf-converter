module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/app/constant/colors.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Color constants for PDFCraft - Unique brand identity
__turbopack_context__.s([
    "COLORS",
    ()=>COLORS
]);
const COLORS = {
    // Primary colors - Deep blue palette for professional feel
    primary: '#2563EB',
    primaryHover: '#1D4ED8',
    primaryLight: '#DBEAFE',
    primaryDark: '#1E40AF',
    // Secondary colors - Complementary orange/amber
    secondary: '#F59E0B',
    secondaryHover: '#D97706',
    secondaryLight: '#FEF3C7',
    // Accent colors - Purple for creativity
    accent: '#7C3AED',
    accentHover: '#6D28D9',
    accentLight: '#EDE9FE',
    // Success/Action colors - Emerald green
    success: '#059669',
    successLight: '#D1FAE5',
    // Warning colors
    warning: '#DC2626',
    warningLight: '#FEE2E2',
    // Info colors
    info: '#0891B2',
    infoLight: '#CFFAFE',
    // Error colors
    error: '#DC2626',
    errorLight: '#FEE2E2',
    // Neutral colors - Enhanced palette
    white: '#FFFFFF',
    gray50: '#F9FAFB',
    gray100: '#F3F4F6',
    gray200: '#E5E7EB',
    gray300: '#D1D5DB',
    gray400: '#9CA3AF',
    gray500: '#6B7280',
    gray600: '#4B5563',
    gray700: '#374151',
    gray800: '#1F2937',
    gray900: '#111827',
    // Background colors
    background: '#FFFFFF',
    backgroundSecondary: '#F9FAFB',
    backgroundTertiary: '#F3F4F6',
    // Text colors
    textPrimary: '#111827',
    textSecondary: '#4B5563',
    textMuted: '#6B7280',
    textLight: '#9CA3AF',
    // Border colors
    border: '#E5E7EB',
    borderLight: '#F3F4F6',
    borderDark: '#D1D5DB',
    // Gradient colors for PDFCraft
    gradientStart: '#2563EB',
    gradientEnd: '#7C3AED',
    gradientSecondary: '#F59E0B',
    gradientSecondaryEnd: '#DC2626'
};
}),
"[project]/app/constant/tools.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// PDF tools configuration with Lucide React icons
__turbopack_context__.s([
    "PDF_TOOLS",
    ()=>PDF_TOOLS,
    "TOOL_CATEGORIES",
    ()=>TOOL_CATEGORIES
]);
const TOOL_CATEGORIES = {
    ALL: 'All',
    ORGANIZE: 'Organize PDF',
    OPTIMIZE: 'Optimize PDF',
    CONVERT: 'Convert PDF',
    EDIT: 'Edit PDF',
    SECURITY: 'PDF Security'
};
const PDF_TOOLS = [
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
}),
"[project]/app/constant/index.js [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ANIMATIONS",
    ()=>ANIMATIONS,
    "APP_CONFIG",
    ()=>APP_CONFIG,
    "LAYOUT",
    ()=>LAYOUT
]);
// Export all constants
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/constant/colors.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$tools$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/constant/tools.js [app-ssr] (ecmascript)");
;
;
const APP_CONFIG = {
    name: 'PDFCraft',
    tagline: 'Transform your PDFs with professional precision',
    description: 'The ultimate PDF toolkit for modern professionals. Edit, convert, and optimize your documents with cutting-edge technology.',
    version: '1.0.0'
};
const LAYOUT = {
    maxWidth: '1200px',
    containerPadding: '24px',
    headerHeight: '80px',
    footerHeight: '60px'
};
const ANIMATIONS = {
    duration: {
        fast: '0.2s',
        normal: '0.3s',
        slow: '0.5s'
    },
    easing: {
        default: 'ease-in-out',
        bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }
};
}),
"[project]/app/common/Header.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/app/constant/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/constant/colors.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wrench.js [app-ssr] (ecmascript) <export default as Wrench>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-ssr] (ecmascript) <export default as Zap>");
'use client';
;
;
;
function Header() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        style: {
            backgroundColor: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].white,
            borderBottom: `1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].border}`,
            padding: '1rem 0',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                width: '44px',
                                height: '44px',
                                background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent} 100%)`,
                                borderRadius: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: `0 4px 12px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}30`,
                                position: 'relative'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"], {
                                    size: 20,
                                    color: "white"
                                }, void 0, false, {
                                    fileName: "[project]/app/common/Header.jsx",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: 'absolute',
                                        top: '-2px',
                                        right: '-2px',
                                        width: '14px',
                                        height: '14px',
                                        background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].secondary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].warning} 100%)`,
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                        size: 8,
                                        color: "white"
                                    }, void 0, false, {
                                        fileName: "[project]/app/common/Header.jsx",
                                        lineNumber: 56,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/common/Header.jsx",
                                    lineNumber: 44,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/common/Header.jsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '24px',
                                        fontWeight: '800',
                                        background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent} 100%)`,
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                        letterSpacing: '-0.5px'
                                    },
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["APP_CONFIG"].name
                                }, void 0, false, {
                                    fileName: "[project]/app/common/Header.jsx",
                                    lineNumber: 60,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '10px',
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].secondary,
                                        fontWeight: '600',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px',
                                        marginTop: '-2px'
                                    },
                                    children: "Professional PDF Tools"
                                }, void 0, false, {
                                    fileName: "[project]/app/common/Header.jsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/common/Header.jsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/common/Header.jsx",
                    lineNumber: 27,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    style: {
                        display: 'flex',
                        gap: '32px',
                        alignItems: 'center'
                    },
                    children: [
                        [
                            'PDF Tools',
                            'Solutions',
                            'Resources',
                            'Pricing'
                        ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#",
                                style: {
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].textSecondary,
                                    textDecoration: 'none',
                                    fontWeight: '600',
                                    fontSize: '15px',
                                    transition: 'all 0.2s ease',
                                    position: 'relative',
                                    padding: '8px 0'
                                },
                                onMouseEnter: (e)=>{
                                    e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary;
                                },
                                onMouseLeave: (e)=>{
                                    e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].textSecondary;
                                },
                                children: item
                            }, item, false, {
                                fileName: "[project]/app/common/Header.jsx",
                                lineNumber: 90,
                                columnNumber: 13
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            style: {
                                background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent} 100%)`,
                                color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].white,
                                border: 'none',
                                padding: '12px 24px',
                                borderRadius: '12px',
                                fontWeight: '700',
                                fontSize: '14px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                boxShadow: `0 4px 12px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}30`,
                                letterSpacing: '0.5px'
                            },
                            onMouseEnter: (e)=>{
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = `0 6px 20px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}40`;
                            },
                            onMouseLeave: (e)=>{
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = `0 4px 12px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}30`;
                            },
                            children: "Get PDFCraft Pro"
                        }, void 0, false, {
                            fileName: "[project]/app/common/Header.jsx",
                            lineNumber: 113,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/common/Header.jsx",
                    lineNumber: 84,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/common/Header.jsx",
            lineNumber: 19,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/common/Header.jsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/common/Footer.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/constant/colors.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$merge$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Merge$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/merge.js [app-ssr] (ecmascript) <export default as Merge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scissors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Scissors$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/scissors.js [app-ssr] (ecmascript) <export default as Scissors>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$archive$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Archive$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/archive.js [app-ssr] (ecmascript) <export default as Archive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$type$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileType$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-type.js [app-ssr] (ecmascript) <export default as FileType>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square-pen.js [app-ssr] (ecmascript) <export default as Edit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/monitor.js [app-ssr] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/smartphone.js [app-ssr] (ecmascript) <export default as Smartphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plug$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plug$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plug.js [app-ssr] (ecmascript) <export default as Plug>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/building-2.js [app-ssr] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-ssr] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.js [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [app-ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileEdit$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-pen.js [app-ssr] (ecmascript) <export default as FileEdit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [app-ssr] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-question-mark.js [app-ssr] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase.js [app-ssr] (ecmascript) <export default as Briefcase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$newspaper$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Newspaper$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/newspaper.js [app-ssr] (ecmascript) <export default as Newspaper>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$handshake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Handshake$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/handshake.js [app-ssr] (ecmascript) <export default as Handshake>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.js [app-ssr] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/twitter.js [app-ssr] (ecmascript) <export default as Twitter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$facebook$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Facebook$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/facebook.js [app-ssr] (ecmascript) <export default as Facebook>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$instagram$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Instagram$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/instagram.js [app-ssr] (ecmascript) <export default as Instagram>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/linkedin.js [app-ssr] (ecmascript) <export default as Linkedin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$youtube$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Youtube$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/youtube.js [app-ssr] (ecmascript) <export default as Youtube>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield.js [app-ssr] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bolt$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bolt$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bolt.js [app-ssr] (ecmascript) <export default as Bolt>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/globe.js [app-ssr] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-ssr] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wrench.js [app-ssr] (ecmascript) <export default as Wrench>");
'use client';
;
;
;
// Icon mapping for dynamic rendering
const iconMap = {
    Merge: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$merge$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Merge$3e$__["Merge"],
    Scissors: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scissors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Scissors$3e$__["Scissors"],
    Archive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$archive$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Archive$3e$__["Archive"],
    FileType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$type$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileType$3e$__["FileType"],
    Edit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"],
    Monitor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"],
    Smartphone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"],
    Plug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plug$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plug$3e$__["Plug"],
    Building2: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"],
    Zap: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"],
    BookOpen: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
    GraduationCap: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
    FileEdit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileEdit$3e$__["FileEdit"],
    ClipboardList: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
    HelpCircle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"],
    Briefcase: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__["Briefcase"],
    Newspaper: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$newspaper$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Newspaper$3e$__["Newspaper"],
    Phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"],
    Handshake: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$handshake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Handshake$3e$__["Handshake"],
    Mail: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"],
    Twitter: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitter$3e$__["Twitter"],
    Facebook: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$facebook$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Facebook$3e$__["Facebook"],
    Instagram: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$instagram$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Instagram$3e$__["Instagram"],
    Linkedin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__["Linkedin"],
    Youtube: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$youtube$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Youtube$3e$__["Youtube"],
    Shield: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
    ShieldCheck: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"],
    Bolt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bolt$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bolt$3e$__["Bolt"],
    Globe: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"],
    CheckCircle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"],
    Wrench: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"]
};
function Footer() {
    const currentYear = new Date().getFullYear();
    const footerSections = [
        {
            title: 'PDF Tools',
            links: [
                {
                    name: 'Merge PDF',
                    href: '/merge-pdf',
                    icon: 'Merge'
                },
                {
                    name: 'Split PDF',
                    href: '/split-pdf',
                    icon: 'Scissors'
                },
                {
                    name: 'Compress PDF',
                    href: '/compress-pdf',
                    icon: 'Archive'
                },
                {
                    name: 'Convert PDF',
                    href: '/convert-pdf',
                    icon: 'FileType'
                },
                {
                    name: 'Edit PDF',
                    href: '/edit-pdf',
                    icon: 'Edit'
                }
            ]
        },
        {
            title: 'Solutions',
            links: [
                {
                    name: 'Desktop App',
                    href: '/desktop',
                    icon: 'Monitor'
                },
                {
                    name: 'Mobile App',
                    href: '/mobile',
                    icon: 'Smartphone'
                },
                {
                    name: 'API Access',
                    href: '/api',
                    icon: 'Plug'
                },
                {
                    name: 'Enterprise',
                    href: '/enterprise',
                    icon: 'Building2'
                },
                {
                    name: 'Integrations',
                    href: '/integrations',
                    icon: 'Zap'
                }
            ]
        },
        {
            title: 'Resources',
            links: [
                {
                    name: 'Documentation',
                    href: '/docs',
                    icon: 'BookOpen'
                },
                {
                    name: 'Tutorials',
                    href: '/tutorials',
                    icon: 'GraduationCap'
                },
                {
                    name: 'Blog',
                    href: '/blog',
                    icon: 'FileEdit'
                },
                {
                    name: 'Templates',
                    href: '/templates',
                    icon: 'ClipboardList'
                },
                {
                    name: 'Support',
                    href: '/support',
                    icon: 'HelpCircle'
                }
            ]
        },
        {
            title: 'Company',
            links: [
                {
                    name: 'About PDFCraft',
                    href: '/about',
                    icon: 'Building2'
                },
                {
                    name: 'Careers',
                    href: '/careers',
                    icon: 'Briefcase'
                },
                {
                    name: 'Press Kit',
                    href: '/press',
                    icon: 'Newspaper'
                },
                {
                    name: 'Contact Us',
                    href: '/contact',
                    icon: 'Phone'
                },
                {
                    name: 'Partners',
                    href: '/partners',
                    icon: 'Handshake'
                }
            ]
        }
    ];
    const socialLinks = [
        {
            icon: 'Mail',
            name: 'Email',
            href: 'mailto:hello@pdfcraft.com',
            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary
        },
        {
            icon: 'Twitter',
            name: 'Twitter',
            href: '#',
            color: '#1DA1F2'
        },
        {
            icon: 'Facebook',
            name: 'Facebook',
            href: '#',
            color: '#4267B2'
        },
        {
            icon: 'Instagram',
            name: 'Instagram',
            href: '#',
            color: '#E4405F'
        },
        {
            icon: 'Linkedin',
            name: 'LinkedIn',
            href: '#',
            color: '#0077B5'
        },
        {
            icon: 'Youtube',
            name: 'YouTube',
            href: '#',
            color: '#FF0000'
        }
    ];
    const trustBadges = [
        {
            icon: 'Shield',
            text: 'Bank-Level Security',
            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].success
        },
        {
            icon: 'ShieldCheck',
            text: 'Privacy First',
            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].info
        },
        {
            icon: 'Bolt',
            text: 'Lightning Fast',
            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].secondary
        },
        {
            icon: 'Globe',
            text: 'Global Infrastructure',
            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent
        },
        {
            icon: 'CheckCircle',
            text: 'SOC 2 Compliant',
            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        style: {
            background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray900} 0%, #0F172A 100%)`,
            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].white,
            position: 'relative',
            overflow: 'hidden'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `
          radial-gradient(circle at 25% 25%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}12 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent}08 0%, transparent 50%),
          radial-gradient(circle at 50% 10%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].secondary}06 0%, transparent 50%)
        `,
                    zIndex: 0
                }
            }, void 0, false, {
                fileName: "[project]/app/common/Footer.jsx",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: `
          linear-gradient(45deg, transparent 40%, rgba(37, 99, 235, 0.03) 50%, transparent 60%),
          linear-gradient(-45deg, transparent 40%, rgba(124, 58, 237, 0.02) 50%, transparent 60%)
        `,
                    backgroundSize: '60px 60px',
                    zIndex: 0
                }
            }, void 0, false, {
                fileName: "[project]/app/common/Footer.jsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    maxWidth: '1400px',
                    margin: '0 auto',
                    padding: '80px 24px 0',
                    position: 'relative',
                    zIndex: 1
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                            gap: '48px',
                            marginBottom: '64px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    gridColumn: 'span 1'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '16px',
                                            marginBottom: '32px'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    width: '64px',
                                                    height: '64px',
                                                    background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent} 100%)`,
                                                    borderRadius: '20px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '32px',
                                                    boxShadow: `0 12px 30px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}40`,
                                                    position: 'relative'
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"], {
                                                        size: 32,
                                                        color: "white"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 154,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            position: 'absolute',
                                                            top: '-4px',
                                                            right: '-4px',
                                                            width: '20px',
                                                            height: '20px',
                                                            background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].secondary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].warning} 100%)`,
                                                            borderRadius: '50%',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            fontSize: '10px',
                                                            boxShadow: `0 4px 12px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].secondary}40`
                                                        },
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bolt$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bolt$3e$__["Bolt"], {
                                                            size: 10,
                                                            color: "white"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/common/Footer.jsx",
                                                            lineNumber: 169,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 155,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 142,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        style: {
                                                            fontSize: '32px',
                                                            fontWeight: '900',
                                                            background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent} 100%)`,
                                                            WebkitBackgroundClip: 'text',
                                                            WebkitTextFillColor: 'transparent',
                                                            backgroundClip: 'text',
                                                            letterSpacing: '-1px',
                                                            marginBottom: '4px'
                                                        },
                                                        children: "PDFCraft"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 173,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].secondary,
                                                            fontWeight: '700',
                                                            textTransform: 'uppercase',
                                                            letterSpacing: '2px'
                                                        },
                                                        children: "Professional PDF Tools"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 185,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 172,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 136,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray300,
                                            lineHeight: '1.8',
                                            fontSize: '16px',
                                            marginBottom: '32px',
                                            maxWidth: '400px'
                                        },
                                        children: "Empowering professionals worldwide with cutting-edge PDF technology. Craft perfect documents with precision, speed, and unmatched reliability."
                                    }, void 0, false, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 197,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(2, 1fr)',
                                            gap: '24px',
                                            marginBottom: '32px'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    textAlign: 'center'
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '28px',
                                                            fontWeight: '900',
                                                            background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent} 100%)`,
                                                            WebkitBackgroundClip: 'text',
                                                            WebkitTextFillColor: 'transparent',
                                                            backgroundClip: 'text',
                                                            marginBottom: '4px'
                                                        },
                                                        children: "25M+"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 216,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                                            textTransform: 'uppercase',
                                                            letterSpacing: '0.5px'
                                                        },
                                                        children: "Documents Crafted"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 227,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 215,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    textAlign: 'center'
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '28px',
                                                            fontWeight: '900',
                                                            background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].secondary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].warning} 100%)`,
                                                            WebkitBackgroundClip: 'text',
                                                            WebkitTextFillColor: 'transparent',
                                                            backgroundClip: 'text',
                                                            marginBottom: '4px'
                                                        },
                                                        children: "500K+"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 237,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                                            textTransform: 'uppercase',
                                                            letterSpacing: '0.5px'
                                                        },
                                                        children: "Pro Users"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 248,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 236,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 209,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                style: {
                                                    fontSize: '14px',
                                                    fontWeight: '700',
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].white,
                                                    marginBottom: '16px',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '1px'
                                                },
                                                children: "Connect With Us"
                                            }, void 0, false, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 261,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    gap: '12px',
                                                    flexWrap: 'wrap'
                                                },
                                                children: socialLinks.map((social, index)=>{
                                                    const IconComponent = iconMap[social.icon];
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: social.href,
                                                        title: social.name,
                                                        style: {
                                                            width: '52px',
                                                            height: '52px',
                                                            background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray800} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray700} 100%)`,
                                                            borderRadius: '18px',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            fontSize: '22px',
                                                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                                            border: `2px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray600}`,
                                                            position: 'relative',
                                                            overflow: 'hidden'
                                                        },
                                                        onMouseEnter: (e)=>{
                                                            e.target.style.background = `linear-gradient(135deg, ${social.color} 0%, ${social.color}CC 100%)`;
                                                            e.target.style.transform = 'translateY(-6px) scale(1.1)';
                                                            e.target.style.boxShadow = `0 15px 35px ${social.color}50`;
                                                            e.target.style.borderColor = social.color;
                                                        },
                                                        onMouseLeave: (e)=>{
                                                            e.target.style.background = `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray800} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray700} 100%)`;
                                                            e.target.style.transform = 'translateY(0) scale(1)';
                                                            e.target.style.boxShadow = 'none';
                                                            e.target.style.borderColor = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray600;
                                                        },
                                                        children: IconComponent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                                                            size: 20
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/common/Footer.jsx",
                                                            lineNumber: 310,
                                                            columnNumber: 41
                                                        }, this)
                                                    }, index, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 279,
                                                        columnNumber: 21
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 271,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 260,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/common/Footer.jsx",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this),
                            footerSections.map((section, sectionIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            style: {
                                                fontSize: '20px',
                                                fontWeight: '800',
                                                marginBottom: '24px',
                                                color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].white,
                                                position: 'relative'
                                            },
                                            children: [
                                                section.title,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        position: 'absolute',
                                                        bottom: '-8px',
                                                        left: 0,
                                                        width: '40px',
                                                        height: '3px',
                                                        background: `linear-gradient(90deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent} 100%)`,
                                                        borderRadius: '2px'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/app/common/Footer.jsx",
                                                    lineNumber: 329,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/common/Footer.jsx",
                                            lineNumber: 321,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            style: {
                                                listStyle: 'none',
                                                padding: 0,
                                                margin: 0
                                            },
                                            children: section.links.map((link, linkIndex)=>{
                                                const IconComponent = iconMap[link.icon];
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    style: {
                                                        marginBottom: '14px'
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: link.href,
                                                        style: {
                                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray300,
                                                            textDecoration: 'none',
                                                            fontSize: '15px',
                                                            transition: 'all 0.3s ease',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '10px',
                                                            padding: '8px 0',
                                                            borderRadius: '10px'
                                                        },
                                                        onMouseEnter: (e)=>{
                                                            e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary;
                                                            e.target.style.transform = 'translateX(12px)';
                                                            e.target.style.background = `linear-gradient(90deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}15 0%, transparent 100%)`;
                                                            e.target.style.paddingLeft = '16px';
                                                        },
                                                        onMouseLeave: (e)=>{
                                                            e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray300;
                                                            e.target.style.transform = 'translateX(0)';
                                                            e.target.style.background = 'transparent';
                                                            e.target.style.paddingLeft = '0';
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    fontSize: '16px',
                                                                    minWidth: '20px',
                                                                    display: 'flex',
                                                                    alignItems: 'center'
                                                                },
                                                                children: IconComponent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                                                                    size: 16
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/common/Footer.jsx",
                                                                    lineNumber: 375,
                                                                    columnNumber: 45
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/common/Footer.jsx",
                                                                lineNumber: 374,
                                                                columnNumber: 25
                                                            }, this),
                                                            link.name
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 348,
                                                        columnNumber: 23
                                                    }, this)
                                                }, linkIndex, false, {
                                                    fileName: "[project]/app/common/Footer.jsx",
                                                    lineNumber: 347,
                                                    columnNumber: 21
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/app/common/Footer.jsx",
                                            lineNumber: 339,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, sectionIndex, true, {
                                    fileName: "[project]/app/common/Footer.jsx",
                                    lineNumber: 320,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/common/Footer.jsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}15 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent}10 100%)`,
                            borderRadius: '28px',
                            padding: '56px',
                            marginBottom: '48px',
                            border: `2px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}30`,
                            position: 'relative',
                            overflow: 'hidden'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    position: 'absolute',
                                    top: '-50%',
                                    right: '-20%',
                                    width: '300px',
                                    height: '300px',
                                    background: `radial-gradient(circle, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent}20 0%, transparent 70%)`,
                                    zIndex: 0
                                }
                            }, void 0, false, {
                                fileName: "[project]/app/common/Footer.jsx",
                                lineNumber: 397,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                                    gap: '40px',
                                    alignItems: 'center',
                                    position: 'relative',
                                    zIndex: 1
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                style: {
                                                    fontSize: '28px',
                                                    fontWeight: '900',
                                                    background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent} 100%)`,
                                                    WebkitBackgroundClip: 'text',
                                                    WebkitTextFillColor: 'transparent',
                                                    backgroundClip: 'text',
                                                    marginBottom: '16px',
                                                    letterSpacing: '-0.5px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '12px'
                                                },
                                                children: [
                                                    "Master PDF Crafting ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bolt$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bolt$3e$__["Bolt"], {
                                                        size: 28,
                                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].secondary
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 429,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 416,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray200,
                                                    fontSize: '18px',
                                                    lineHeight: '1.7',
                                                    marginBottom: '0'
                                                },
                                                children: "Join our community of professionals and get exclusive tips, advanced tutorials, and early access to new features."
                                            }, void 0, false, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 431,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 415,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    gap: '16px',
                                                    marginBottom: '20px'
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "email",
                                                        placeholder: "Enter your professional email",
                                                        style: {
                                                            flex: 1,
                                                            padding: '18px 24px',
                                                            borderRadius: '20px',
                                                            border: `2px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}40`,
                                                            background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray800} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray700} 100%)`,
                                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].white,
                                                            fontSize: '16px',
                                                            outline: 'none',
                                                            transition: 'all 0.3s ease'
                                                        },
                                                        onFocus: (e)=>{
                                                            e.target.style.borderColor = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary;
                                                            e.target.style.boxShadow = `0 0 0 4px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}30`;
                                                            e.target.style.background = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray800;
                                                        },
                                                        onBlur: (e)=>{
                                                            e.target.style.borderColor = `${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}40`;
                                                            e.target.style.boxShadow = 'none';
                                                            e.target.style.background = `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray800} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray700} 100%)`;
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 447,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        style: {
                                                            background: `linear-gradient(135deg, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary} 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].accent} 100%)`,
                                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].white,
                                                            border: 'none',
                                                            padding: '18px 36px',
                                                            borderRadius: '20px',
                                                            fontSize: '16px',
                                                            fontWeight: '800',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.3s ease',
                                                            boxShadow: `0 10px 30px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}40`,
                                                            whiteSpace: 'nowrap'
                                                        },
                                                        onMouseEnter: (e)=>{
                                                            e.target.style.transform = 'translateY(-3px) scale(1.05)';
                                                            e.target.style.boxShadow = `0 15px 40px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}50`;
                                                        },
                                                        onMouseLeave: (e)=>{
                                                            e.target.style.transform = 'translateY(0) scale(1)';
                                                            e.target.style.boxShadow = `0 10px 30px ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary}40`;
                                                        },
                                                        children: "Join PDFCraft Pro"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/common/Footer.jsx",
                                                        lineNumber: 472,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 442,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    fontSize: '13px',
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                                    margin: 0
                                                },
                                                children: "Professional insights delivered weekly. Unsubscribe anytime. Your privacy is our priority."
                                            }, void 0, false, {
                                                fileName: "[project]/app/common/Footer.jsx",
                                                lineNumber: 496,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 441,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/common/Footer.jsx",
                                lineNumber: 407,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/common/Footer.jsx",
                        lineNumber: 388,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '40px',
                            flexWrap: 'wrap',
                            marginBottom: '48px',
                            padding: '40px 0',
                            borderTop: `2px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray800}`,
                            borderBottom: `2px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray800}`
                        },
                        children: trustBadges.map((badge, index)=>{
                            const IconComponent = iconMap[badge.icon];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                    fontSize: '15px',
                                    fontWeight: '600',
                                    transition: 'all 0.3s ease',
                                    padding: '12px 20px',
                                    borderRadius: '16px',
                                    border: `1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray700}`
                                },
                                onMouseEnter: (e)=>{
                                    e.target.style.color = badge.color;
                                    e.target.style.transform = 'translateY(-4px)';
                                    e.target.style.background = `${badge.color}10`;
                                    e.target.style.borderColor = badge.color;
                                },
                                onMouseLeave: (e)=>{
                                    e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400;
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.background = 'transparent';
                                    e.target.style.borderColor = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray700;
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: '20px',
                                            color: badge.color,
                                            display: 'flex',
                                            alignItems: 'center'
                                        },
                                        children: IconComponent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/app/common/Footer.jsx",
                                            lineNumber: 549,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 548,
                                        columnNumber: 17
                                    }, this),
                                    badge.text
                                ]
                            }, index, true, {
                                fileName: "[project]/app/common/Footer.jsx",
                                lineNumber: 521,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/app/common/Footer.jsx",
                        lineNumber: 508,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '24px',
                            paddingBottom: '40px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                    fontSize: '15px'
                                },
                                children: [
                                    "© ",
                                    currentYear,
                                    " PDFCraft. All rights reserved. Crafted with precision for professionals worldwide."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/common/Footer.jsx",
                                lineNumber: 566,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    gap: '32px',
                                    alignItems: 'center',
                                    flexWrap: 'wrap'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/privacy",
                                        style: {
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                            textDecoration: 'none',
                                            fontSize: '15px',
                                            transition: 'color 0.2s ease',
                                            fontWeight: '500'
                                        },
                                        onMouseEnter: (e)=>e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary,
                                        onMouseLeave: (e)=>e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                        children: "Privacy Policy"
                                    }, void 0, false, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 579,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/terms",
                                        style: {
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                            textDecoration: 'none',
                                            fontSize: '15px',
                                            transition: 'color 0.2s ease',
                                            fontWeight: '500'
                                        },
                                        onMouseEnter: (e)=>e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary,
                                        onMouseLeave: (e)=>e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                        children: "Terms of Service"
                                    }, void 0, false, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 590,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/security",
                                        style: {
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                            textDecoration: 'none',
                                            fontSize: '15px',
                                            transition: 'color 0.2s ease',
                                            fontWeight: '500'
                                        },
                                        onMouseEnter: (e)=>e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].primary,
                                        onMouseLeave: (e)=>e.target.style.color = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$constant$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].gray400,
                                        children: "Security"
                                    }, void 0, false, {
                                        fileName: "[project]/app/common/Footer.jsx",
                                        lineNumber: 601,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/common/Footer.jsx",
                                lineNumber: 573,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/common/Footer.jsx",
                        lineNumber: 558,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/common/Footer.jsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/common/Footer.jsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__3d90c0be._.js.map