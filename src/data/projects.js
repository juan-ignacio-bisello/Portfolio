export const projects = [
  {
    id: "loa",
    title: {
      es: "Sistema de Gestión de Ventas y CRM Empresarial (LOA)",
      en: "Sales Management System and Enterprise CRM (LOA)"
    },
    role: {
      es: "Arquitecto y Desarrollador Fullstack Lead",
      en: "Architect & Lead Full Stack Developer"
    },
    description: {
      es: "Sistema integral desarrollado a medida y desplegado en producción real para la gestión automatizada y sincronizada de múltiples sucursales físicas en simultáneo. Resuelve la sincronización de inventario en tiempo real, control riguroso de stock y auditoría de flujos financieros complejos.",
      en: "Comprehensive custom-built system deployed in real production for the automated and synchronized management of multiple physical branches simultaneously. Solves real-time inventory synchronization, strict stock control, and auditing of complex financial flows."
    },
    keyFeatures: [
      {
        es: "Integración completa de Mercado Pago como pasarela principal de cobros en puntos de venta.",
        en: "Full integration of Mercado Pago as the primary payment gateway for points of sale."
      },
      {
        es: "Módulo de gestión financiera avanzada: administración automática de cuentas corrientes de clientes, historiales de ventas y seguimiento de pagos pendientes.",
        en: "Advanced financial management module: automatic administration of customer current accounts, sales histories, and tracking of pending payments."
      },
      {
        es: "Módulo Vertical de Salud (Óptica): Gestión segura de historiales médicos y prescripciones ópticas integradas al perfil de cada usuario.",
        en: "Vertical Health Module (Optics): Secure management of medical histories and optical prescriptions integrated into each user's profile."
      },
      {
        es: "Automatización e Ingesta de Datos: Procesamiento e importación masiva de catálogos complejos (productos y cristales) mediante parseo de archivos Excel con validaciones estrictas.",
        en: "Automation and Data Ingestion: Processing and massive import of complex catalogs (products and lenses) through Excel file parsing with strict validations."
      },
      {
        es: "Automatización y Visión por Computadora: Integración de Google Cloud Vision API para OCR y digitalización de datos, automatizaciones mediante tareas programadas (Node-cron), y manipulación eficiente de imágenes de productos (Sharp).",
        en: "Automation and Computer Vision: Integration of Google Cloud Vision API for OCR and data digitization, automations via scheduled tasks (Node-cron), and efficient image manipulation (Sharp)."
      },
      {
        es: "Comunicación y Experiencia de Usuario: Notificaciones y sincronización bidireccional en tiempo real con WebSockets (Socket.io), lecturas ágiles de códigos de barras/QR desde el navegador (ZXing/Html5-qrcode) y generación dinámica de comprobantes en PDF.",
        en: "Communication and User Experience: Real-time notifications and bidirectional synchronization with WebSockets (Socket.io), agile barcode/QR readings from the browser (ZXing/Html5-qrcode), and dynamic generation of PDF receipts."
      }
    ],
    stack: ["TypeScript", "React 19", "Express 5", "PostgreSQL", "@tanstack/react-query", "@reduxjs/toolkit", "Tailwind CSS", "socket.io-client", "Jest/Vitest", "Google Cloud Vision API", "MercadoPago API", "html5-qrcode", "@zxing/library"],
    images: {
      desktop: "",
      mobile: ""
    },
    liveLink: null,
    githubLink: null
  },
  {
    id: "serendipia",
    title: {
      es: "Serendipia E-commerce",
      en: "Serendipia E-commerce"
    },
    role: {
      es: "Desarrollador Fullstack",
      en: "Full Stack Developer"
    },
    description: {
      es: "Plataforma e-commerce para productos de diseño. Incluye autenticación con roles (RBAC), panel administrativo (CRUD) completo, carrito de compras y gestión de categorías. Rutas privadas para administración y gestión optimizada de imágenes.",
      en: "E-commerce platform for design products. Includes role-based authentication (RBAC), a complete administrative panel (CRUD), shopping cart, and category management. Private routes for administration and optimized image management."
    },
    keyFeatures: [
      {
        es: "Autenticación y Seguridad: Control de acceso basado en roles (RBAC) y rutas privadas protegidas para la administración del sistema.",
        en: "Authentication and Security: Role-based access control (RBAC) and protected private routes for system administration."
      },
      {
        es: "Panel de Administración (CRUD): Gestión completa de productos, categorías, inventario y órdenes desde un panel centralizado.",
        en: "Administrative Panel (CRUD): Complete management of products, categories, inventory, and orders from a centralized panel."
      },
      {
        es: "Arquitectura MERN: Desarrollo fullstack sólido utilizando MongoDB, Express, React y Node.js.",
        en: "MERN Architecture: Solid fullstack development using MongoDB, Express, React, and Node.js."
      },
      {
        es: "Gestión de Multimedia: Integración fluida con Cloudinary para almacenamiento y optimización de imágenes en la nube.",
        en: "Multimedia Management: Seamless integration with Cloudinary for cloud image storage and optimization."
      }
    ],
    stack: ["React", "Redux Toolkit", "TailwindCSS", "Node.js", "Express", "MongoDB", "Cloudinary"],
    images: {
      desktop: "https://res.cloudinary.com/dfuwdpual/image/upload/v1752678467/Serendipia_twt6kq.jpg",
      desktopSecondary: "https://res.cloudinary.com/dfuwdpual/image/upload/v1752680003/Serendipia_adminPanel_lxfga3.jpg",
      mobile: "https://res.cloudinary.com/dfuwdpual/image/upload/v1752678467/Serendipia_2_emovtx.jpg"
    },
    liveLink: "https://serendipia.onrender.com/",
    githubLink: null
  }
];
