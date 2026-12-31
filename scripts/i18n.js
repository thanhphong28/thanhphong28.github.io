/* ============================================================
   PORTFOLIO I18N — English (Default) & Vietnamese Dictionary
   ============================================================ */

(function () {
  const STORAGE_KEY = "portfolio_lang";

  const TRANSLATIONS = {
    en: {
      pageTitle: "Nguyen Thanh Phong — Breeze Boy Portfolio",
      metaDesc: "Portfolio of Nguyen Thanh Phong — Frontend & Mobile Developer (Full-Stack Oriented) in Ho Chi Minh City. React, Next.js, TypeScript, Three.js, React Native, Kotlin Android, Supabase & Rust.",
      skipLink: "Skip to main content",

      // Navbar & Mobile Drawer
      navExp: "Experience",
      navPersonal: "Projects",
      navAcademic: "Archive",
      navAbout: "Profile",
      navContact: "Contact",
      navAvailable: "Open to work",
      navCv: "Resume",
      mobExp: "Work Experience",
      mobPersonal: "Personal Projects",
      mobAcademic: "Featured Archive",
      mobAbout: "Profile & Skills",
      mobContact: "Contact & FAQ",
      mobCv: "Download CV (PDF)",

      // Hero
      heroEyebrow: "FRONTEND · MOBILE · FULL-STACK",
      heroLine1: "Nguyen Thanh",
      heroSubtext: "Frontend & Mobile Engineer with a full-stack orientation, building Web, Mobile, and Desktop products for real-world operations — from an EMR system serving nearly 200 clinics to 3D WebGL, Kotlin Android, and Rust.",
      heroCtaWork: "View projects",
      heroCtaCv: "Download CV (PDF)",
      heroCity: "HO CHI MINH CITY · GMT+7",

      // Marquee
      mq315: "315 MEDICAL · WEB EMR · REACT NATIVE · KOTLIN ANDROID",
      mq777: "BREEZE BOY 777 · 3D WEBGL SHOWROOM & 2K UV BAKER",
      mqThi: "BREEZE THI STUDIO · 258+ INVITATIONS & 12 LED 60FPS",
      mqOs: "BREEZEOS · RUST ~15 MB RAM",
      mqIsland: "BREEZEISLAND · KOTLIN 120HZ",
      mqChauLinh: "CHAU LINH ERP · NEXT.JS 16 + SUPABASE",
      mqTfc: "TFC-BOXING SAAS · -80% MANUAL WORK",
      mqSgu: "SAIGON UNIVERSITY · B.ENG. IN IT",

      // Section 01: Experience
      expHeading: "Work Experience",
      expLead: "Hands-on engineering in production environments — from EdTech platforms and provincial management systems to healthcare EMR software serving clinic chains.",
      exp1Date: "03/2026 — Present",
      exp1Status: "Current Role",
      exp1Role: 'Frontend &amp; Mobile Developer <span class="exp-org">· 315 Medical Corporation</span>',
      exp1B1: "Maintain and develop core business modules on the EMR platform (React, TypeScript) serving a chain of nearly 200 clinics with thousands of daily patient visits.",
      exp1B2: "Contributed to building Mobile v1 with React Native, bringing core clinical workflows from Web to mobile devices.",
      exp1B3: "Owned development of the Android Native app in Kotlin for Mobile v2 (splitting into dedicated iOS & Android codebases) for tighter control over performance and stability.",
      exp1B4: "Integrated RESTful APIs, refined UI/UX with the product team, and maintained consistent sprint delivery.",

      exp2Date: "09/2025 — 11/2025",
      exp2Tag: "Internship · Team Lead",
      exp2Role: 'Frontend Developer Intern &amp; Team Lead <span class="exp-org">· VNA Group</span>',
      exp2B1: "Led a 5-intern team building a provincial Occupational Safety & Health Management System (Next.js, NestJS).",
      exp2B2: "Established coding conventions, distributed tasks, translated mockups into production UI, and integrated backend APIs.",
      exp2B3: "Conducted pull request reviews and debugged complex business logic with the team prior to handover.",

      exp3Date: "04/2025 — 05/2025",
      exp3Tag: "Tech Support",
      exp3Role: 'Systems Technical Specialist <span class="exp-org">· K12Online Viettel</span>',
      exp3B1: "Configured the EdTech platform via Admin Dashboard and provided on-site onboarding and technical troubleshooting for teachers and students across schools.",

      // Section 02: Personal Projects
      projHeading: "Selected Personal Projects",
      projLead: "End-to-end products I designed, engineered, and shipped — from 3D WebGL showrooms and live commercial SaaS to pure-native Rust and Kotlin apps.",
      p1Cat: "01 / 3D WEBGL & E-COMMERCE",
      p1Title: "BREEZE BOY 777 — 3D Atelier",
      p1Hl: "WebGL Cloth Shader 60fps · 2K UV Baker · Atomic SQL",
      p1Desc: "Streetwear e-commerce featuring a <strong>3D WebGL/R3F</strong> clothing rack showroom at 60fps with custom vertex shaders for fabric drape and 360° garment rotation. Admin includes a <strong>2048px UV Atlas</strong> baker from 2D art plus row-locked atomic checkout on <strong>Supabase RLS</strong>.",
      p2Cat: "02 / CREATIVE STUDIO & SAAS",
      p2Title: "Breeze Thi Studio",
      p2Hl: "258+ Templates · Visual Editor · 12 LED 60fps",
      p2Desc: "Live commercial platform with <strong>258+ interactive invitation templates</strong> tuned for Zalo WebView &amp; iOS Safari, complete with Hover Live Demo, RSVP, and VietQR. Includes a <strong>Canva-style Visual Editor</strong> with server-encrypted templates, a <strong>60fps Canvas</strong> engine for 12 LED presets (4K/WebM export), and Admin CRM.",
      p3Cat: "03 / NATIVE SYSTEMS",
      p3Title: "BreezeOS — Modern Glass Desktop for Windows 11",
      p3Hl: "Rust Pure Native · ~15 MB RAM",
      p3Desc: "Pure-Rust Glass desktop environment built on Win32 API &amp; DirectComposition (no Electron/WebView), running at roughly <strong>15 MB RAM</strong> idle. Features magnified app Deck, Dynamic Notch (media/lyrics, Focus Timer, image/ZIP compression), multi-monitor Rail, Quick Search, and OTA updates.",
      p4Cat: "04 / MOBILE SYSTEMS",
      p4Title: "BreezeIsland — Dynamic Island Android",
      p4Hl: "120Hz Spring Physics · Zero Root",
      p4Desc: "Pure-Kotlin Live Activity &amp; Sound Island built for Galaxy Z Flip 5 (One UI 9), running at <strong>120Hz</strong> via Closed-Form Damped Spring physics. Zero Root &amp; Zero Accessibility required — fully safe with banking apps and VNeID, bilingual VI–EN, and OTA self-updating.",
      p5Cat: "05 / FULLSTACK WEB & ERP",
      p5Title: "Chau Linh Wedding Restaurant",
      p5Hl: "SEO/JSON-LD · Full Admin ERP",
      p5Desc: "SEO/JSON-LD commercial booking website paired with a full Admin ERP for real-world operations: banquet hall scheduling, automated quotes, contracts, revenue/expense charts (Recharts), menus, and real-time CMS.",
      p6Cat: "06 / SAAS PLATFORM",
      p6Title: "TFC-Boxing Studio Management",
      p6Hl: "-80% Manual Work · QR Check-in",
      p6Desc: "Studio operations SaaS featuring a central command dashboard, billing workflows, and mobile-first QR attendance check-in, cutting manual tracking effort by roughly <strong>80%</strong>.",
      p7Cat: "07 / REALTIME WEB APP",
      p7Title: "Couple Schedule & Master Plan",
      p7Hl: "Real-time Sync · Native Feel",
      p7Desc: "Real-time synced scheduling web app powered by Supabase, with Vite bundle optimization for fast, native-like responsiveness on mobile browsers.",
      btnLiveDemo: "Live Demo",
      btnGithub: "GitHub",
      btnViewGithub: "View source on GitHub",
      btnTryDemo: "Try Live Demo",
      privateRepo: "Private SaaS Repository",

      // Section 03: Academic Archive
      archHeading: "Featured Academic Projects",
      archLead: "Selected systems built during university — pick any project to watch its recorded demo.",
      arch1Sum: "Real-time cinema ticketing with concurrent seat locking & QR payment.",
      arch1Desc: "Multi-cinema ticketing system with concurrent seat locking to prevent double booking, QR payment, and role-based admin dashboard.",
      arch1Link: "Source Code on GitHub",
      arch2Sum: "Minimalist storefront with streamlined checkout and order/inventory admin.",
      arch2Desc: "Minimalist e-commerce storefront with a streamlined cart-to-checkout flow plus order and inventory management.",
      arch2Link: "View on GitHub",
      arch3Sum: "Electronic medical records with 3-tier RBAC & REST API lookup.",
      arch3Desc: "Electronic medical record system with 3-tier RBAC (Patient, Doctor, Admin) and REST API lookup.",
      arch3Link: "View on GitHub",
      arch4Sum: "Sneaker storefront built with pure HTML/CSS & Vanilla JS.",
      arch4Desc: "Sneaker storefront built with pure HTML/CSS and Vanilla JavaScript, focused on scroll-driven animations and micro-interactions.",
      arch4Link: "Open Live Demo",
      videoPlaying: "Playing",
      videoPaused: "Paused",

      // Section 04: Monograph / About
      aboutQuote: "“Great software doesn’t just pass logic checks — it feels <em>light and effortless</em> in real users’ hands.”",
      aboutBio: "Software Engineering graduate (5-year engineering program) from Saigon University. Comfortable owning products end-to-end — from UI and 60/120fps motion to backend data structures — prioritizing readable, maintainable code that runs reliably even on mid-range devices.",
      skillsHeading: "Technical Skills",
      eduHeading: "Education & Certifications",
      sguName: "Saigon University (SGU)",
      sguSub: "B.Eng. in Information Technology · Software Engineering",
      sguNote: "5-year engineering program covering DSA, OOP, Design Patterns, System Architecture, and Agile/Scrum.",
      toeicName: "TOEIC 515 Certificate",
      toeicNote: "Comfortable reading technical documentation and communicating in daily engineering workflows.",
      uxNote: "User research, wireframing, and interactive product prototyping.",
      aiNote: "Applying AI tools to accelerate testing and automate repetitive development workflows.",
      beyondHeading: "Passions & Craft",
      beyond1Title: "Visual & UI Design",
      beyond1Note: "Regularly recreate complex interfaces and experiment with visual media to sharpen instincts for layout, typography, lighting, and UI motion rhythm.",
      beyond2Note: "Self-taught digital mixing & mastering. Attentive listening to subtle audio details carries over into smoother animations and tactile UI interactions.",
      beyond3Title: "Product Mindset",
      beyond3Note: "Shipping code isn’t the finish line — great software runs reliably in production, stays maintainable as teams grow, and solves user problems cleanly.",

      // Section 05: Contact & FAQ
      contactHeading: "Let’s talk about your next role.",
      contactLead: "I’m open to full-time Frontend, Mobile, or Full-Stack Engineer opportunities in Ho Chi Minh City (On-site / Hybrid) or Remote.",
      copyHint: "Copy",
      copiedHint: "Copied",
      locationText: "Ho Chi Minh City, Vietnam",
      faqHeading: "Frequently Asked Questions",
      faq1Q: "What roles are you looking for?",
      faq1A: "Full-time Frontend, Mobile (React Native / Kotlin Android), or Full-Stack Engineer — especially product teams working deeply with React, Next.js, TypeScript, or mobile apps.",
      faq2Q: "What work arrangements are you open to?",
      faq2A: "On-site or Hybrid in Ho Chi Minh City, or fully Remote.",
      faq3Q: "How do you approach building a new feature from scratch?",
      faq3A: "Clarify business requirements before writing code, align on data flow and Figma UI, structure clean modular components, and test directly on real mid-range devices.",
      formTitle: "Send a direct message",
      formNameLabel: "Full name",
      formNamePh: "Alex Nguyen",
      formEmailLabel: "Email address",
      formEmailPh: "hr@company.com",
      formMsgLabel: "Message",
      formMsgPh: "Share details about the role, project, or interview schedule...",
      formSubmit: "Send message",
      formSending: "Sending message...",
      formSent: "Sent successfully",
      formErrEmpty: "Please fill in all fields before sending.",
      formSuccess: "Your message has been sent to Nguyen Thanh Phong. Thank you for reaching out.",
      formErrPrefix: "Could not send automatically. You can ",
      formErrLink: "click here to send via Email directly",
      formErrSuffix: ".",

      // Footer
      footerCopy: "© 2026 Nguyen Thanh Phong — Frontend & Mobile Developer (Full-Stack Oriented)",
      backTop: "Back to top"
    },

    vi: {
      pageTitle: "Nguyễn Thanh Phong — Breeze Boy Portfolio",
      metaDesc: "Portfolio của Nguyễn Thanh Phong — Frontend & Mobile Developer (Định hướng Full-Stack) tại TP. Hồ Chí Minh. React, Next.js, TypeScript, Three.js, React Native, Kotlin Android, Supabase & Rust.",
      skipLink: "Chuyển tới nội dung chính",

      // Navbar & Mobile Drawer
      navExp: "Kinh nghiệm",
      navPersonal: "Dự án",
      navAcademic: "Đồ án",
      navAbout: "Hồ sơ",
      navContact: "Liên hệ",
      navAvailable: "Sẵn sàng nhận việc",
      navCv: "Tải CV",
      mobExp: "Kinh nghiệm làm việc",
      mobPersonal: "Dự án cá nhân",
      mobAcademic: "Đồ án nổi bật",
      mobAbout: "Hồ sơ & Kỹ năng",
      mobContact: "Kết nối & FAQ",
      mobCv: "Tải CV (PDF)",

      // Hero
      heroEyebrow: "FRONTEND · MOBILE · FULL-STACK",
      heroLine1: "Nguyễn Thanh",
      heroSubtext: "Kỹ sư Frontend & Mobile định hướng Fullstack, xây dựng sản phẩm Web, Mobile và Desktop phục vụ vận hành thực tế — từ hệ thống EMR gần 200 phòng khám đến WebGL, Kotlin Android và Rust.",
      heroCtaWork: "Xem dự án",
      heroCtaCv: "Tải CV (PDF)",
      heroCity: "TP. HỒ CHÍ MINH · GMT+7",

      // Marquee
      mq315: "315 MEDICAL · WEB EMR · REACT NATIVE · KOTLIN ANDROID",
      mq777: "BREEZE BOY 777 · 3D WEBGL SHOWROOM & 2K UV BAKER",
      mqThi: "BREEZE THI STUDIO · 258+ MẪU THIỆP & 12 LED 60FPS",
      mqOs: "BREEZEOS · RUST ~15 MB RAM",
      mqIsland: "BREEZEISLAND · KOTLIN 120HZ",
      mqChauLinh: "CHÂU LINH ERP · NEXT.JS 16 + SUPABASE",
      mqTfc: "TFC-BOXING SAAS · -80% THAO TÁC THỦ CÔNG",
      mqSgu: "ĐẠI HỌC SÀI GÒN · KỸ SƯ CNTT",

      // Section 01: Experience
      expHeading: "Kinh nghiệm làm việc",
      expLead: "Trực tiếp vận hành và phát triển phần mềm trong môi trường doanh nghiệp — từ nền tảng EdTech, hệ thống quản lý cấp Sở đến phần mềm y tế chuỗi phòng khám.",
      exp1Date: "03/2026 — Hiện tại",
      exp1Status: "Đang công tác",
      exp1Role: 'Frontend &amp; Mobile Developer <span class="exp-org">· Công ty Cổ phần Y tế 315</span>',
      exp1B1: "Bảo trì và phát triển các module nghiệp vụ lõi trên hệ thống EMR (React, TypeScript) phục vụ chuỗi gần 200 phòng khám, xử lý hàng ngàn lượt khám mỗi ngày.",
      exp1B2: "Tham gia xây dựng ứng dụng Mobile v1 bằng React Native, đưa các luồng nghiệp vụ chính từ Web lên thiết bị di động.",
      exp1B3: "Phụ trách phát triển ứng dụng Android Native bằng Kotlin cho phiên bản Mobile v2 (tách riêng 2 codebase iOS & Android) để kiểm soát hiệu năng và độ ổn định tốt hơn.",
      exp1B4: "Tích hợp RESTful API, tinh chỉnh UI/UX cùng team sản phẩm và giữ tiến độ bàn giao ổn định theo từng sprint.",

      exp2Date: "09/2025 — 11/2025",
      exp2Tag: "Internship · Team Lead",
      exp2Role: 'Frontend Developer Intern &amp; Team Lead <span class="exp-org">· VNA Group</span>',
      exp2B1: "Dẫn dắt nhóm 5 thực tập sinh xây dựng Hệ thống Quản lý An toàn Vệ sinh Lao động cấp Sở (Next.js, NestJS).",
      exp2B2: "Thống nhất quy ước code, chia task, dựng giao diện từ mockup và ghép API với phía backend.",
      exp2B3: "Review pull request và cùng team gỡ các lỗi logic phức tạp trước khi bàn giao.",

      exp3Date: "04/2025 — 05/2025",
      exp3Tag: "Tech Support",
      exp3Role: 'Nhân viên Kỹ thuật Hệ thống <span class="exp-org">· K12Online Viettel</span>',
      exp3B1: "Cấu hình hệ thống EdTech qua Admin Dashboard và trực tiếp hướng dẫn, xử lý sự cố kỹ thuật cho giáo viên, học sinh tại các điểm trường.",

      // Section 02: Personal Projects
      projHeading: "Dự án cá nhân tiêu biểu",
      projLead: "Các sản phẩm tôi tự thiết kế và triển khai hoàn chỉnh — từ showroom 3D WebGL, nền tảng SaaS đang chạy thực tế đến ứng dụng Native bằng Rust và Kotlin.",
      p1Cat: "01 / 3D WEBGL & E-COMMERCE",
      p1Title: "BREEZE BOY 777 — 3D Atelier",
      p1Hl: "WebGL Cloth Shader 60fps · 2K UV Baker · Atomic SQL",
      p1Desc: "Web bán streetwear có showroom sào đồ <strong>3D WebGL/R3F</strong> chạy 60fps với custom vertex shader mô phỏng độ rủ vải và xoay áo 360°. Trang Admin có bộ tạo <strong>UV Atlas 2048px</strong> từ ảnh 2D để đẩy áo mới lên sào 3D, kèm đặt hàng khóa dòng trên <strong>Supabase RLS</strong>.",
      p2Cat: "02 / CREATIVE STUDIO & SAAS",
      p2Title: "Breeze Thi Studio",
      p2Hl: "258+ Mẫu Thiệp · Visual Editor · 12 LED 60fps",
      p2Desc: "Nền tảng kinh doanh thực tế với <strong>258+ mẫu thiệp tương tác</strong> tối ưu riêng cho Zalo WebView &amp; iOS Safari, kèm Hover Live Demo, RSVP và VietQR. Có sẵn <strong>Visual Editor kiểu Canva</strong> mã hóa template phía server, <strong>Canvas 60fps</strong> cho 12 mẫu LED (xuất 4K/WebM) và Admin CRM.",
      p3Cat: "03 / NATIVE SYSTEMS",
      p3Title: "BreezeOS — Modern Glass Desktop for Windows 11",
      p3Hl: "Rust Pure Native · ~15 MB RAM",
      p3Desc: "Desktop Glass viết thuần Rust qua Win32 API &amp; DirectComposition (không Electron/WebView), chiếm khoảng <strong>15 MB RAM</strong> chạy nền. Gồm Deck phóng đại app, Dynamic Notch (nhạc/lyrics, Focus Timer, nén ảnh/ZIP), Rail đa màn hình, Quick Search và OTA.",
      p4Cat: "04 / MOBILE SYSTEMS",
      p4Title: "BreezeIsland — Dynamic Island Android",
      p4Hl: "120Hz Spring Physics · Zero Root",
      p4Desc: "Live Activity &amp; Sound Island thuần Kotlin cho Galaxy Z Flip 5 (One UI 9), chạy <strong>120Hz</strong> bằng Closed-Form Damped Spring. Không cần Root hay Accessibility nên an toàn với app ngân hàng và VNeID, có Việt–Anh và tự cập nhật OTA.",
      p5Cat: "05 / FULLSTACK WEB & ERP",
      p5Title: "Nhà Hàng Tiệc Cưới Châu Linh",
      p5Hl: "SEO/JSON-LD · Full Admin ERP",
      p5Desc: "Website giới thiệu &amp; đặt tiệc chuẩn SEO/JSON-LD đi kèm Admin ERP quản lý vận hành thực tế: lịch sảnh tiệc, báo giá tự động, hợp đồng, thu chi (Recharts), thực đơn và CMS cập nhật nội dung trực tiếp.",
      p6Cat: "06 / SAAS PLATFORM",
      p6Title: "TFC-Boxing Studio Management",
      p6Hl: "-80% Thao tác thủ công · QR Check-in",
      p6Desc: "Hệ thống quản lý phòng tập gồm trang điều hành trung tâm, luồng thu phí và điểm danh QR trên điện thoại, giúp giảm khoảng <strong>80%</strong> thao tác ghi chép thủ công cho nhân viên.",
      p7Cat: "07 / REALTIME WEB APP",
      p7Title: "Couple Schedule & Master Plan",
      p7Hl: "Real-time Sync · Native Feel",
      p7Desc: "Ứng dụng web quản lý lịch trình đồng bộ realtime qua Supabase, tối ưu dung lượng bundle bằng Vite để thao tác phản hồi nhanh trên cả điện thoại.",
      btnLiveDemo: "Live Demo",
      btnGithub: "GitHub",
      btnViewGithub: "Xem mã nguồn trên GitHub",
      btnTryDemo: "Trải nghiệm Live Demo",
      privateRepo: "Private SaaS Repository",

      // Section 03: Academic Archive
      archHeading: "Đồ án nổi bật",
      archLead: "Một số đồ án hệ thống tôi thực hiện trong quá trình học — chọn từng mục để xem bản ghi demo trực tiếp.",
      arch1Sum: "Đặt vé xem phim realtime, khóa ghế đồng thời chống trùng vé & thanh toán QR.",
      arch1Desc: "Hệ thống đặt vé đa cụm rạp có cơ chế khóa ghế đồng thời chống đặt trùng, thanh toán QR và trang quản trị phân quyền.",
      arch1Link: "Source Code trên GitHub",
      arch2Sum: "Web bán hàng tối giản, luồng thanh toán gọn và quản lý đơn hàng, tồn kho.",
      arch2Desc: "Web bán hàng tối giản với luồng giỏ hàng – thanh toán gọn nhẹ và trang quản lý đơn hàng, tồn kho.",
      arch2Link: "Xem trên GitHub",
      arch3Sum: "Quản lý hồ sơ bệnh án điện tử phân quyền RBAC 3 vai trò & REST API.",
      arch3Desc: "Hệ thống quản lý hồ sơ bệnh án phân quyền 3 vai trò (Bệnh nhân, Bác sĩ, Quản trị) và tra cứu qua REST API.",
      arch3Link: "Xem trên GitHub",
      arch4Sum: "Giao diện cửa hàng giày thể thao bằng HTML/CSS & Vanilla JS thuần.",
      arch4Desc: "Website bán giày thể thao làm bằng HTML/CSS và Vanilla JavaScript thuần, tập trung vào animation theo cuộn trang và micro-interactions.",
      arch4Link: "Mở Live Demo",
      videoPlaying: "Đang phát",
      videoPaused: "Tạm dừng",

      // Section 04: Monograph / About
      aboutQuote: "“Phần mềm tốt không chỉ chạy đúng logic — mà phải <em>nhẹ và mượt</em> khi đưa lên tay người dùng thật.”",
      aboutBio: "Tốt nghiệp Kỹ sư Kỹ thuật Phần mềm (hệ 5 năm) tại Đại học Sài Gòn. Tôi quen làm sản phẩm trọn vẹn từ giao diện, chuyển động 60/120fps cho đến cấu trúc dữ liệu phía sau — ưu tiên code dễ đọc, dễ sửa và chạy ổn định trên cả thiết bị cấu hình trung bình.",
      skillsHeading: "Kỹ năng chuyên môn",
      eduHeading: "Học vấn & Chứng chỉ",
      sguName: "Đại học Sài Gòn (SGU)",
      sguSub: "Kỹ sư Công nghệ Thông tin · Kỹ thuật Phần mềm",
      sguNote: "Chương trình 5 năm nền tảng DSA, OOP, Design Patterns, Kiến trúc hệ thống và Agile/Scrum.",
      toeicName: "Chứng chỉ TOEIC 515",
      toeicNote: "Đọc hiểu tài liệu kỹ thuật tiếng Anh và trao đổi công việc hàng ngày.",
      uxNote: "Quy trình nghiên cứu người dùng, wireframe và dựng prototype sản phẩm.",
      aiNote: "Ứng dụng công cụ AI để tăng tốc kiểm thử và xử lý các tác vụ lặp trong phát triển phần mềm.",
      beyondHeading: "Đam mê & Sáng tạo",
      beyond1Title: "Thiết kế & Thị giác",
      beyond1Note: "Thường xuyên dựng lại các giao diện khó và thử nghiệm hình ảnh/video để rèn mắt nhìn về bố cục, typography, ánh sáng và nhịp chuyển động UI.",
      beyond2Note: "Tự học mixing & mastering âm thanh số. Thói quen nghe kỹ từng chi tiết nhỏ giúp tôi để tâm hơn đến độ mượt của animation và cảm giác bấm trên giao diện.",
      beyond3Title: "Cách làm sản phẩm",
      beyond3Note: "Code xong chưa phải là xong — sản phẩm tốt là sản phẩm chạy ổn định ngoài thực tế, dễ bảo trì khi team mở rộng và giải quyết gọn việc của người dùng.",

      // Section 05: Contact & FAQ
      contactHeading: "Trao đổi về cơ hội mới.",
      contactLead: "Tôi đang tìm kiếm cơ hội ở vị trí Frontend, Mobile hoặc Fullstack Engineer toàn thời gian tại TP.HCM (On-site / Hybrid) hoặc Remote.",
      copyHint: "Sao chép",
      copiedHint: "Đã sao chép",
      locationText: "TP. Hồ Chí Minh, Việt Nam",
      faqHeading: "Câu hỏi thường gặp",
      faq1Q: "Bạn đang tìm kiếm vị trí công việc nào?",
      faq1A: "Vị trí Frontend, Mobile (React Native / Kotlin Android) hoặc Fullstack Engineer toàn thời gian — ưu tiên các đội sản phẩm làm sâu về React, Next.js, TypeScript hoặc ứng dụng di động.",
      faq2Q: "Hình thức làm việc bạn có thể đáp ứng?",
      faq2A: "On-site, Hybrid tại TP. Hồ Chí Minh hoặc Remote toàn phần.",
      faq3Q: "Cách bạn tiếp cận một tính năng mới từ đầu?",
      faq3A: "Đọc kỹ bài toán nghiệp vụ trước khi mở code, chốt luồng dữ liệu và giao diện trên Figma, chia component gọn gàng rồi kiểm thử trực tiếp trên máy thật ở cấu hình trung bình.",
      formTitle: "Gửi tin nhắn trực tiếp",
      formNameLabel: "Họ và tên",
      formNamePh: "Nguyễn Minh Anh",
      formEmailLabel: "Địa chỉ email",
      formEmailPh: "hr@congty.vn",
      formMsgLabel: "Nội dung trao đổi",
      formMsgPh: "Mô tả vị trí tuyển dụng, dự án hoặc lịch phỏng vấn bạn muốn trao đổi...",
      formSubmit: "Gửi tin nhắn",
      formSending: "Đang gửi tin nhắn...",
      formSent: "Đã gửi thành công",
      formErrEmpty: "Vui lòng điền đầy đủ thông tin trước khi gửi.",
      formSuccess: "Tin nhắn đã được gửi tới Nguyễn Thanh Phong. Cảm ơn bạn đã liên hệ.",
      formErrPrefix: "Không thể gửi tự động. Bạn có thể ",
      formErrLink: "bấm vào đây để gửi trực tiếp qua Email",
      formErrSuffix: ".",

      // Footer
      footerCopy: "© 2026 Nguyễn Thanh Phong — Frontend & Mobile Developer (Định hướng Full-Stack)",
      backTop: "Lên đầu trang"
    }
  };

  let currentLang = "en";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "vi") currentLang = saved;
  } catch (_) {}

  const t = (key) => {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    return dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] || "");
  };

  const applyLanguage = (lang, persist) => {
    currentLang = lang === "vi" ? "vi" : "en";
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch (_) {}
    }

    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("metaDesc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (val) el.setAttribute("placeholder", val);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang: currentLang } }));
  };

  window.PortfolioI18n = {
    getLang: () => currentLang,
    setLang: (lang) => applyLanguage(lang, true),
    t
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang && lang !== currentLang) {
          applyLanguage(lang, true);
        }
      });
    });

    applyLanguage(currentLang, false);
  });
})();
