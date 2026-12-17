/* OWS Solutions - website content (EN / AR)
   Source: "OWS Labs - Website Content & Brand Guide" supplied by the owner.
   Arabic home copy is verbatim from the guide; remaining Arabic is a full
   translation prepared for the site (MSA, professional). Product names stay
   in English in both languages, per the guide's localization rules. */

const SITE = {
  brand: "OWS Solutions",
  /* Each product lives on its own site; every product link here opens it there. */
  tourUrl: "https://omarmohamedalawa.github.io/ows-tour-site/",
  vrUrl: "https://omarmohamedalawa.github.io/apartment-vr-tour/",
  intelligenceUrl: "https://omarmohamedalawa.github.io/ows-intelligence-site/",
  product: "OWS Intelligence",
  locales: ["en", "ar"],

  // Company social links shown at the very bottom right of the footer.
  // Once the SaaS is deployed, set socialApiUrl to the public endpoint that
  // serves these links from AI Business OS settings; the site then reads them
  // live. Until then this static list is used. An entry is { name, url } with
  // name one of: x, instagram, linkedin, facebook, tiktok, youtube.
  social: [],
  socialApiUrl: "",

  // SaaS self-service signup. While empty, the header button keeps pointing to
  // the contact page. After deployment, set this to the SaaS signup URL so
  // visitors can create their own company from the website.
  saasSignupUrl: "https://ows-intelligence-demo.onrender.com/demo/owner",
  demoNote: {
    en: "The demo opens as the store owner with sample data. It is not a real signup, and after a quiet spell it can take about a minute to wake.",
    ar: "الديمو بيفتح كمالك المتجر ببيانات تجريبية، مش تسجيل حقيقي. ولو كان نايم، ممكن ياخد حوالي دقيقة يصحى."
  },
  ctaSignup: { en: "Create your company", ar: "أنشئ شركتك" },
  ctaDemo: { en: "Try the live demo", ar: "جرّب الديمو الحي" },
  meta: {
    en: { title: "OWS Solutions - Software that helps businesses start, run and grow", desc: "OWS Solutions builds intelligent business software: OWS Intelligence, an AI-powered platform to start, run and grow a business, and OWS Tour, 360° property walkthroughs opened from a single link." },
    ar: { title: "OWS Solutions - برمجيات تساعد الأعمال على أن تبدأ وتعمل وتنمو", desc: "تبني OWS Solutions برمجيات أعمال ذكية: OWS Intelligence منصة مدعومة بالذكاء الاصطناعي لبدء مشروعك وتشغيله وتنميته، وOWS Tour جولات ٣٦٠° للعقارات تُفتح من رابط واحد." },
  },
  nav: [
    { id: "home", en: "Home", ar: "الرئيسية" },

    /* The company sells more than one product, so the products sit together behind one
       menu item instead of taking two slots in a bar that must not clip. */
    { id: "products", en: "Products", ar: "المنتجات", short: { en: "Products", ar: "المنتجات" }, children: [
      { id: "platform", en: "OWS Intelligence", ar: "OWS Intelligence", short: { en: "OWS Intelligence", ar: "OWS Intelligence" }, url: "https://omarmohamedalawa.github.io/ows-intelligence-site/" },
      { id: "tour", en: "OWS Tour", ar: "OWS Tour", short: { en: "OWS Tour", ar: "OWS Tour" }, url: "https://omarmohamedalawa.github.io/ows-tour-site/" },
      { id: "vr", en: "OWS Tour VR", ar: "OWS Tour VR", short: { en: "OWS Tour VR", ar: "OWS Tour VR" }, url: "https://omarmohamedalawa.github.io/apartment-vr-tour/", plain: true },
    ] },
    { id: "about", en: "About", ar: "من نحن" },
    { id: "pricing", en: "Pricing", ar: "الأسعار" },
  ],
  ctaNav: { en: "Book a Demo", ar: "احجز عرضًا توضيحيًا" },
  pages: {
    home: {
      en: {
        heroKicker: "OWS Solutions",
        heroTitle: "Software that helps businesses start, run and grow.",
        heroSupport: "",
        heroLead: "OWS Solutions builds intelligent business software for entrepreneurs and growing companies in the Middle East and North Africa. Three products so far - a business platform, 360 degree property tours, and the VR walkthrough that goes with them - each with its own site.",
        ctaPrimary: "Meet OWS Intelligence",
        ctaSecondary: "Book a Demo",
        trust: ["Made for MENA businesses", "Arabic & English", "AI-Powered Business Tools", "Built for Growing Businesses"],
        productsLabel: "Products",
        productsTitle: "Three products, one company.",
        productsBody: "OWS Solutions builds and supports all three. Each product has its own site - open it from the card.",
        products: [
          {
            name: "OWS Intelligence",
            accent: "intel",
            chip: "Live demo",
            text: "An AI-powered business platform: store, orders, inventory and customers in one connected workspace, with automation and an AI sales agent working from your real data.",
            points: ["Commerce, inventory and orders", "Automation and AI agents", "Reporting on real business data"],
            cta: "Explore OWS Intelligence",
            icon: "spark",
            url: "https://omarmohamedalawa.github.io/ows-intelligence-site/",
          },
          {
            name: "OWS Tour",
            chip: "Live",
            text: "360° property walkthroughs built from the renders you already produce, opened by a client from a single link on a phone, a laptop or a headset.",
            points: ["2:1 renders, uncropped", "Doorways linked to their rooms", "Your brand on your own domain"],
            cta: "Explore OWS Tour",
            icon: "door",
            url: "https://omarmohamedalawa.github.io/ows-tour-site/",
          },
          {
            name: "OWS Tour VR",
            accent: "vr",
            chip: "Demo",
            text: "The VR side of OWS Tour: the same walkthrough opened inside a headset, so a client can stand in the apartment before it is built.",
            points: ["Opens on a Quest from one link", "Five rooms of a real house", "No app to install"],
            cta: "Open the VR demo",
            icon: "image",
            url: "https://omarmohamedalawa.github.io/apartment-vr-tour/",
            plain: true,
          },
        ],
        pathsTitle: "Choose Your Path",
        paths: [
          { name: "Your Business Starts Here", text: "Have an idea? Set up your store, products, prices, orders and customers in one place, no technical experience needed.", cta: "Start Your Journey" },
          { name: "Run Smarter. Grow Further.", text: "Already selling? Bring your orders, inventory, customers and reports into one connected workspace, and see what is really happening in your business.", cta: "Grow Your Business" },
        ],
        aiTitle: "Inside OWS Intelligence: AI, Automation and an AI Agent",
        aiLead: "More than a website. A place to run your business, with three kinds of intelligence behind your store.",
        aiCards: [
          { icon: "spark", name: "AI built into the platform.", text: "Product, order and customer data live in one connected workspace, so AI tools work from your real business data and not from guesses." },
          { icon: "bolt", name: "Built-in automation.", text: "Set rules and workflows for the routine work: order status updates, low-stock alerts, follow-up reminders and scheduled reports. You choose what runs, and the owner stays in control." },
          { icon: "chat", name: "An AI sales agent.", text: "Our AI sales agent answers customers from your real catalog, suggests alternatives and helps complete the order, so you do not lose a sale while you are busy." },
        ],
        aiNote: "",
        problemsTitle: "Why businesses move to OWS Intelligence",
        startTitle: "From Idea to Launch in Five Steps",
        startSteps: [
          { name: "Define Your Business", text: "Idea, activity type, target customer." },
          { name: "Build Your Business", text: "Products, prices, catalog, store." },
          { name: "Set Up Operations", text: "Orders, inventory, customers, payment and shipping methods." },
          { name: "Launch Your Sales", text: "Sales channels ready to receive customers." },
          { name: "Manage Your Business", text: "Sales, orders, performance from one dashboard." },
        ],
        startNote: "Some setup steps, such as feasibility studies, suppliers and licensing, happen outside the platform.",
        growTitle: "From Scattered Operations to One Connected Business",
        growSteps: [
          { name: "Connect your channels and data.", text: "" },
          { name: "Centralize products, customers and orders.", text: "" },
          { name: "Automate repetitive work.", text: "" },
          { name: "Analyze performance and spot opportunities.", text: "" },
          { name: "Grow based on data.", text: "" },
        ],
        problems: [
          { name: "Never Lose a Customer to a Missed Order", text: "Every order and customer conversation lands in one place, so nothing gets lost between apps and notebooks." },
          { name: "Run Your Business in One Place", text: "Products, inventory, orders and customers, connected in a single workspace instead of five separate tools." },
          { name: "Know What Is Really Happening", text: "Sales, product and customer reports show you what sells, what stalls, and where to act next." },
        ],
        finalTitle: "Bring Your Business Together.",
        finalBody: "Start building a more connected way to run your business.",
        finalPrimary: "Book a Demo",
        finalSecondary: "Explore OWS Intelligence",
        finalThird: "Explore OWS Tour",
      },
      ar: {
        heroKicker: "OWS Solutions",
        heroTitle: "برمجيات تساعد الأعمال على أن تبدأ وتعمل وتنمو.",
        heroSupport: "",
        heroLead: "تبني OWS Solutions برمجيات أعمال ذكية لرواد الأعمال والشركات المتنامية في الشرق الأوسط وشمال أفريقيا. ثلاثة منتجات حتى الآن - منصة لإدارة الأعمال، وجولات عقارية ٣٦٠°، والجولة الافتراضية المرتبطة بها - ولكل منتج موقعه الخاص.",
        ctaPrimary: "تعرّف على OWS Intelligence",
        ctaSecondary: "احجز عرضًا توضيحيًا",
        trust: ["مصمم لأعمال المنطقة", "عربي وإنجليزي", "أدوات أعمال بالذكاء الاصطناعي", "مصمم للمشاريع المتنامية"],
        productsLabel: "المنتجات",
        productsTitle: "ثلاثة منتجات، شركة واحدة.",
        productsBody: "OWS Solutions تبني المنتجات الثلاثة وتدعمها. لكل منتج موقعه الخاص - افتحه من البطاقة.",
        products: [
          {
            name: "OWS Intelligence",
            accent: "intel",
            chip: "ديمو حي",
            text: "منصة أعمال مدعومة بالذكاء الاصطناعي: المتجر والطلبات والمخزون والعملاء في مساحة واحدة مترابطة، مع أتمتة ووكيل بيع ذكي يعمل من بياناتك الحقيقية.",
            points: ["التجارة والمخزون والطلبات", "الأتمتة ووكلاء الذكاء الاصطناعي", "تقارير من بيانات العمل الحقيقية"],
            cta: "اكتشف OWS Intelligence",
            icon: "spark",
            url: "https://omarmohamedalawa.github.io/ows-intelligence-site/",
          },
          {
            name: "OWS Tour",
            chip: "متاح",
            text: "جولات ٣٦٠° للعقارات تُبنى من الرندرات التي تنتجها، يفتحها العميل من رابط واحد على الهاتف أو الحاسوب أو النظارة.",
            points: ["رندرات 2:1 بلا قصّ", "أبواب موصولة بغرفها", "بعلامتك وعلى دومينك"],
            cta: "اكتشف OWS Tour",
            icon: "door",
            url: "https://omarmohamedalawa.github.io/ows-tour-site/",
          },
          {
            name: "OWS Tour VR",
            accent: "vr",
            chip: "ديمو",
            text: "الجانب الافتراضي من OWS Tour: الجولة نفسها تُفتح داخل النظارة، فيقف العميل في الشقة قبل أن تُبنى.",
            points: ["تُفتح على Quest من رابط واحد", "خمس غرف من بيت حقيقي", "بلا تطبيق يُثبَّت"],
            cta: "افتح عرض الواقع الافتراضي",
            icon: "image",
            url: "https://omarmohamedalawa.github.io/apartment-vr-tour/",
            plain: true,
          },
        ],
        pathsTitle: "اختر طريقك",
        paths: [
          { name: "مشروعك يبدأ من هنا", text: "لديك فكرة؟ جهّز متجرك ومنتجاتك وأسعارك وطلباتك وعملاءك من مكان واحد، دون الحاجة إلى خبرة تقنية.", cta: "ابدأ رحلتك" },
          { name: "اعمل بذكاء أكبر. وانمُ أكثر.", text: "تبيع بالفعل؟ وحّد طلباتك ومخزونك وعملاءك وتقاريرك في مساحة عمل واحدة مترابطة، واعرف ما يحدث في نشاطك فعلًا.", cta: "طوّر مشروعك" },
        ],
        aiTitle: "داخل OWS Intelligence: ذكاء اصطناعي وأتمتة ووكيل ذكي",
        aiLead: "أكثر من مجرد موقع، إنه مكان تدير فيه عملك، وخلف متجرك ثلاث طبقات من الذكاء.",
        aiCards: [
          { icon: "spark", name: "ذكاء اصطناعي داخل المنصة.", text: "بيانات المنتجات والطلبات والعملاء في مساحة عمل واحدة مترابطة، فتعمل أدوات الذكاء الاصطناعي على بيانات عملك الحقيقية لا على التخمين." },
          { icon: "bolt", name: "أتمتة مدمجة.", text: "حدّد قواعد وسير عمل للمهام الروتينية: تحديث حالة الطلبات، وتنبيهات نفاد المخزون، وتذكيرات المتابعة، وتقارير مجدولة. أنت من يختار ما يعمل تلقائيًا، وأنت من يتحكم به." },
          { icon: "chat", name: "وكيل مبيعات ذكي.", text: "يرد وكيل المبيعات الذكي على عملائك اعتمادًا على كتالوجك الحقيقي، ويقترح بدائل، ويساعد في إتمام الطلب، فلا تخسر عملية بيع وأنت مشغول." },
        ],
        aiNote: "",
        problemsTitle: "لماذا تنتقل الشركات إلى OWS Intelligence",
        startTitle: "من الفكرة إلى الانطلاق في خمس خطوات",
        startSteps: [
          { name: "عرّف مشروعك", text: "الفكرة ونوع النشاط والعميل المستهدف." },
          { name: "ابنِ مشروعك", text: "المنتجات والأسعار والكتالوج والمتجر." },
          { name: "جهّز عملياتك", text: "الطلبات والمخزون والعملاء ووسائل الدفع والشحن." },
          { name: "أطلق مبيعاتك", text: "قنوات البيع جاهزة لاستقبال عملائك." },
          { name: "أدر مشروعك", text: "المبيعات والطلبات والأداء من لوحة واحدة." },
        ],
        startNote: "بعض خطوات التأسيس، مثل دراسة الجدوى والموردين والتراخيص، تتم خارج المنصة.",
        growTitle: "من إدارة مشتتة إلى نشاط تجاري واحد مترابط",
        growSteps: [
          { name: "اربط قنواتك وبياناتك.", text: "" },
          { name: "وحّد المنتجات والعملاء والطلبات.", text: "" },
          { name: "أتمت الأعمال المتكررة.", text: "" },
          { name: "حلّل الأداء واكتشف الفرص.", text: "" },
          { name: "انمُ على أساس البيانات.", text: "" },
        ],
        problems: [
          { name: "لا تخسر عميلًا بسبب طلب ضائع", text: "كل طلباتك ومحادثات عملائك في مكان واحد، فلا يضيع شيء بين التطبيقات والدفاتر." },
          { name: "كل أعمالك من مكان واحد", text: "المنتجات والمخزون والطلبات والعملاء في مساحة عمل واحدة، بدلًا من خمس أدوات متفرقة." },
          { name: "اعرف ما يحدث فعلًا", text: "تقارير المبيعات والمنتجات والعملاء تُظهر لك ما يحقق مبيعات وما يتراجع وأين تتحرك بعد ذلك." },
        ],
        finalTitle: "اجمع أعمالك في مكان واحد.",
        finalBody: "ابدأ طريقة أذكى وأكثر ترابطًا لإدارة مشروعك.",
        finalPrimary: "احجز عرضًا توضيحيًا",
        finalSecondary: "استكشف OWS Intelligence",
        finalThird: "اكتشف OWS Tour",
      },
    },
    platform: {
      en: {
        heroKicker: "OWS Intelligence",
        heroTitle: "Start. Run. Grow.",
        heroLead: "Two journeys, one platform: start your business from idea to first sale, or bring your running operations into one connected workspace.",
        journeys: [
          { name: "Your Business Starts Here", text: "From idea to launch in five steps.", cta: "See the Start Path", route: "start" },
          { name: "Run Smarter. Grow Further.", text: "From scattered operations to one connected business.", cta: "See the Grow Path", route: "grow" },
        ],
        features: [
          { name: "Commerce & Store Management", text: "Manage your online presence, product catalog, variants, orders, and customer experience." },
          { name: "AI Agents & Customer Engagement", text: "Create AI-powered agents that assist with customer inquiries and supported business workflows." },
          { name: "Automation & Workflows", text: "Connect events, conditions, and actions to automate repetitive business processes." },
          { name: "Operations & Inventory", text: "Bring inventory visibility, branch operations, and order fulfillment into a unified environment." },
          { name: "Business Intelligence", text: "Monitor performance, analyze business activity, and turn operational data into actionable insights." },
          { name: "Integration Hub", text: "Connect external platforms through supported APIs, webhooks, and synchronization workflows." },
        ],
        dataTitle: "Built Around Connected Business Data",
        dataBody: "The platform is designed around shared business records and controlled access, helping different modules work with consistent information.",
        cta: "Explore OWS Intelligence",
        crossLabel: "Also from OWS Solutions",
        crossName: "OWS Tour",
        crossText: "360° property walkthroughs built from the renders you already produce, opened by a client from a single link on a phone, a laptop or a headset.",
        crossCta: "Explore OWS Tour",
        crossUrl: "https://omarmohamedalawa.github.io/ows-tour-site/",
      },
      ar: {
        heroKicker: "OWS Intelligence",
        heroTitle: "ابدأ. شغّل. انمُ.",
        heroLead: "طريقان ومنصة واحدة: ابدأ مشروعك من الفكرة حتى أول عملية بيع، أو وحّد عملياتك القائمة في مساحة عمل واحدة مترابطة.",
        journeys: [
          { name: "مشروعك يبدأ من هنا", text: "من الفكرة إلى الانطلاق في خمس خطوات.", cta: "اكتشف طريق البداية", route: "start" },
          { name: "اعمل بذكاء أكبر. وانمُ أكثر.", text: "من إدارة مشتتة إلى نشاط تجاري واحد مترابط.", cta: "اكتشف طريق النمو", route: "grow" },
        ],
        features: [
          { name: "التجارة وإدارة المتجر", text: "إدارة حضورك على الإنترنت وكتالوج المنتجات والمتغيرات والطلبات وتجربة العملاء." },
          { name: "وكلاء الذكاء الاصطناعي وتفاعل العملاء", text: "أنشئ وكلاء مدعومين بالذكاء الاصطناعي يساعدون في استفسارات العملاء وسير العمل المعتمد." },
          { name: "الأتمتة وسير العمل", text: "اربط الأحداث والشروط والإجراءات لأتمتة العمليات التجارية المتكررة." },
          { name: "العمليات والمخزون", text: "اجمع رؤية المخزون وعمليات الفروع وتجهيز الطلبات في بيئة موحدة." },
          { name: "ذكاء الأعمال", text: "راقب الأداء وحلّل النشاط التجاري وحوّل البيانات التشغيلية إلى رؤى قابلة للتنفيذ." },
          { name: "مركز التكاملات", text: "اربط المنصات الخارجية عبر واجهات برمجة التطبيقات والـ webhooks وسير عمل المزامنة المدعومة." },
        ],
        dataTitle: "مصممة حول بيانات أعمال مترابطة",
        dataBody: "صُممت المنصة حول سجلات أعمال مشتركة وصلاحيات وصول مُتحكم بها، لتعمل الوحدات المختلفة بمعلومات متسقة.",
        cta: "اكتشف المنصة",
        crossLabel: "منتجات أخرى",
        crossName: "OWS Tour",
        crossText: "جولات ٣٦٠° للعقارات تُبنى من رندراتك، يفتحها العميل من رابط واحد على الهاتف أو الحاسوب أو النظارة.",
        crossCta: "اكتشف OWS Tour",
        crossUrl: "https://omarmohamedalawa.github.io/ows-tour-site/",
      },
    },
    /* OWS Tour is a second, shipping product with its own pricing. It lives here as a product
       page of the company site; the app itself stays on its own deployment. Prices and plan
       contents mirror what the tour site states, in Egyptian pounds, one rate of 50 EGP to the dollar. */
    tour: {
      en: {
        heroKicker: "OWS Tour",
        heroTitle: "One render, one link, a walkthrough your client can walk.",
        heroLead: "OWS Tour turns the renders you already produce into a 360° walkthrough a client opens from a link, on a phone, a laptop or a headset. Nothing to install, nothing to download.",
        liveCta: "Open a live tour",
        liveExample: "Live example",
        liveName: "Courtyard Villa",
        liveAlt: "A published OWS Tour of Courtyard Villa: the courtyard render, with the doorway to the living room marked.",
        liveOpen: "Open the tour",
        liveUrl: "https://omarmohamedalawa.github.io/tour-studio/?t=r8zaheic",
        secondaryCta: "Book a walkthrough",
        studioNote: "Tours are built in Tour Studio, which asks for an account.",
        studioCta: "Go to Tour Studio",
        studioUrl: "https://omarmohamedalawa.github.io/tour-studio/",
        howLabel: "How it works",
        howTitle: "From render to link in three steps.",
        how: [
          { name: "Upload the render", text: "Export at 2:1 and upload it as it is. Nothing is cropped, stretched or retouched, and every image becomes a room with its own name." },
          { name: "Link the doorways", text: "Mark each door in the image and point it at the room behind it. The tour then reads as one connected space instead of a set of pictures." },
          { name: "Send the link", text: "The tour opens on any device, with no sign-up for the client and no application to install. The same link also opens inside a headset." },
        ],
        insideLabel: "What a tour carries",
        insideTitle: "Everything the client sees is your work and your brand.",
        inside: [
          { icon: "image", name: "2:1 renders, uncropped", text: "Every image is shown at its full 2:1 frame, straight out of 3ds Max, Corona or any other renderer." },
          { icon: "door", name: "Doorways linked to rooms", text: "A marker on every door and a room behind it, so the walkthrough stays one continuous scene." },
          { icon: "device", name: "Phone, laptop, headset", text: "The same link works on a small screen and inside a headset, with no app to install." },
          { icon: "chart", name: "View statistics", text: "Who opened the tour and how long they stayed, from the Pro plan up." },
        ],
        brandLabel: "White label",
        brandTitle: "Your brand, not ours.",
        brandBody: "The tour carries your logo, your name and your colour, on your own domain on paid plans. OWS does not appear anywhere the client can see.",
        brandPoints: ["Your logo and colour on every tour", "Your own domain on Pro and Agency", "A share link that carries your name"],
        pricingLabel: "Pricing",
        pricingTitle: "Plans",
        pricingLead: "Priced per month in Egyptian pounds.",
        priceUnit: "EGP / month",
        popularLabel: "Most chosen",
        plans: [
          { name: "Free", price: "0", tag: "Try it on one apartment before you pay.", points: ["One tour", "Six rooms", "Share link"] },
          { name: "Starter", price: "1,500", tag: "For a studio running one or two tours a month.", points: ["Five tours", "Ten rooms per tour", "Branded link"] },
          { name: "Pro", price: "3,500", tag: "For a company where tours are part of the offer.", points: ["Twenty tours", "Twenty rooms per tour", "Own domain", "View statistics"] },
          { name: "Agency", price: "7,000", tag: "For a full team selling projects every week.", points: ["Unlimited tours", "Unlimited rooms", "Several users", "Own domain"] },
        ],
        pricingNote: "Plan prices are monthly, in Egyptian pounds (EGP). One dollar is EGP 50.",
        whoLabel: "Who it is for",
        whoTitle: "Built for people who sell space.",
        who: ["Real-estate developers", "Brokers", "Interior and finishing companies", "Hospitality"],
        finalTitle: "Walk through a live tour.",
        finalBody: "Open a published tour on your phone, or book a walkthrough and we will show you how one is built.",
        crossLabel: "Also from OWS Solutions",
        crossName: "OWS Intelligence",
        crossText: "The AI business platform behind the company: commerce, inventory, automation and an AI agent in one workspace.",
        crossCta: "Explore OWS Intelligence",
      },
      ar: {
        heroKicker: "OWS Tour",
        heroTitle: "رندر واحد، رابط واحد، جولة يمشي فيها عميلك.",
        heroLead: "يحوّل OWS Tour الرندرات التي تنتجها بالفعل إلى جولة ٣٦٠° يفتحها العميل من رابط، على الهاتف أو الحاسوب أو النظارة. بلا تطبيق يُثبَّت ولا ملف يُحمَّل.",
        liveCta: "افتح جولة حيّة",
        liveExample: "مثال حي",
        liveName: "Courtyard Villa",
        liveAlt: "جولة منشورة لـ Courtyard Villa: رندر الفناء، وعليه علامة على باب غرفة المعيشة.",
        liveOpen: "افتح الجولة",
        liveUrl: "https://omarmohamedalawa.github.io/tour-studio/?t=r8zaheic",
        secondaryCta: "احجز عرضًا",
        studioNote: "تُبنى الجولات في استوديو الجولات، وهو يتطلب حسابًا.",
        studioCta: "ادخل إلى استوديو الجولات",
        studioUrl: "https://omarmohamedalawa.github.io/tour-studio/",
        howLabel: "كيف يعمل",
        howTitle: "من الرندر إلى الرابط في ثلاث خطوات.",
        how: [
          { name: "ارفع الرندر", text: "صدّر الصورة بنسبة 2:1 وارفعها كما هي. لا قصّ ولا تمديد ولا معالجة، وكل صورة تصبح غرفة باسمها." },
          { name: "اربط الأبواب", text: "حدّد كل باب في الصورة ووجّهه إلى الغرفة التي خلفه، فتُقرأ الجولة كمساحة واحدة متصلة لا كصور متفرقة." },
          { name: "أرسل الرابط", text: "تُفتح الجولة على أي جهاز، بلا تسجيل للعميل وبلا تطبيق. والرابط نفسه يُفتح داخل النظارة." },
        ],
        insideLabel: "ماذا تحمل الجولة",
        insideTitle: "كل ما يراه العميل هو عملك وعلامتك.",
        inside: [
          { icon: "image", name: "رندرات 2:1 بلا قصّ", text: "كل صورة تُعرض بإطارها الكامل بنسبة 2:1، من 3ds Max أو Corona أو أي مُصدِّر آخر." },
          { icon: "door", name: "أبواب موصولة بالغرف", text: "علامة على كل باب وغرفة خلفه، فتبقى الجولة مشهدًا واحدًا متصلًا." },
          { icon: "device", name: "هاتف وحاسوب ونظارة", text: "الرابط نفسه يعمل على الشاشة الصغيرة وداخل النظارة، بلا تطبيق." },
          { icon: "chart", name: "إحصاءات المشاهدة", text: "من فتح الجولة وكم بقي فيها، بدءًا من خطة Pro." },
        ],
        brandLabel: "بعلامتك",
        brandTitle: "بعلامتك، لا بعلامتنا.",
        brandBody: "تحمل الجولة شعارك واسمك ولونك، وعلى دومينك الخاص في الخطط المدفوعة. لا يظهر اسم OWS في أي شيء يراه العميل.",
        brandPoints: ["شعارك ولونك على كل جولة", "دومينك الخاص في Pro وAgency", "رابط مشاركة يحمل اسمك"],
        pricingLabel: "الأسعار",
        pricingTitle: "الخطط",
        pricingLead: "أسعار شهرية بالجنيه المصري.",
        priceUnit: "ج.م / شهر",
        popularLabel: "الأكثر اختيارًا",
        plans: [
          { name: "Free", price: "0", tag: "جرّب على شقة واحدة قبل أن تدفع.", points: ["جولة واحدة", "ست غرف", "رابط مشاركة"] },
          { name: "Starter", price: "1,500", tag: "لمكتب يعمل على جولة أو جولتين في الشهر.", points: ["خمس جولات", "عشر غرف للجولة", "رابط بعلامتك"] },
          { name: "Pro", price: "3,500", tag: "لشركة أصبحت الجولات جزءًا من عرضها.", points: ["عشرون جولة", "عشرون غرفة للجولة", "دومين خاص", "إحصاءات المشاهدة"] },
          { name: "Agency", price: "7,000", tag: "لفريق كامل يبيع مشاريع كل أسبوع.", points: ["جولات غير محدودة", "غرف غير محدودة", "عدة مستخدمين", "دومين خاص"] },
        ],
        pricingNote: "أسعار الخطط شهرية بالجنيه المصري (ج.م). الدولار على 50 ج.م.",
        whoLabel: "لمن",
        whoTitle: "لمن يبيع المساحات.",
        who: ["مطوّرو العقارات", "الوسطاء العقاريون", "شركات التشطيبات والديكور", "الفنادق والضيافة"],
        finalTitle: "شاهد جولة حيّة.",
        finalBody: "افتح جولة منشورة على هاتفك، أو احجز عرضًا لنُريك كيف تُبنى جولة.",
        crossLabel: "منتجات أخرى",
        crossName: "OWS Intelligence",
        crossText: "منصة الأعمال المدعومة بالذكاء الاصطناعي: التجارة والمخزون والأتمتة ووكيل ذكي في مساحة واحدة.",
        crossCta: "اكتشف OWS Intelligence",
      },
    },
    "ai-agents": {
      en: {
        heroTitle: "AI Agents That Understand Your Business.",
        heroLead: "Move beyond generic chatbots.",
        heroBody: "OWS Intelligence connects AI agents to your business knowledge and authorized tools, enabling them to assist with real customer and operational workflows.",
        doTitle: "What AI Agents Can Do",
        doPoints: [
          "Answer product and service questions using approved business information.",
          "Help customers discover relevant products.",
          "Support order-related inquiries where connected data is available.",
          "Assist with lead qualification and follow-up workflows.",
          "Escalate conversations to human team members.",
          "Operate across your sales channels.",
        ],
        controlsTitle: "Built With Business Controls",
        controlsLead: "Your AI agents should operate within clear boundaries.",
        controls: [
          "Controlled tool permissions.",
          "Business-specific knowledge.",
          "Human handover.",
          "Conversation history.",
          "Auditable actions.",
          "Safe fallback when information is unavailable.",
        ],
        cta: "Discover AI Agents",
      },
      ar: {
        heroTitle: "وكلاء ذكاء اصطناعي يفهمون أعمالك.",
        heroLead: "تجاوز روبوتات المحادثة التقليدية.",
        heroBody: "يربط OWS Intelligence وكلاء الذكاء الاصطناعي بمعرفة شركتك وأدواتك المصرح بها، ليتمكنوا من المساعدة في سير عمل حقيقي للعملاء والعمليات.",
        doTitle: "ماذا يستطيع وكلاء الذكاء الاصطناعي أن يفعلوا",
        doPoints: [
          "الإجابة عن أسئلة المنتجات والخدمات باستخدام معلومات معتمدة من الشركة.",
          "مساعدة العملاء في اكتشاف المنتجات المناسبة.",
          "دعم الاستفسارات المتعلقة بالطلبات عند توفر البيانات المتصلة.",
          "المساعدة في تأهيل العملاء المحتملين وسير عمل المتابعة.",
          "تصعيد المحادثات إلى أعضاء الفريق البشري.",
          "العمل عبر قنوات البيع الخاصة بك.",
        ],
        controlsTitle: "مصمم بضوابط تناسب الأعمال",
        controlsLead: "يجب أن يعمل وكلاء الذكاء الاصطناعي ضمن حدود واضحة.",
        controls: [
          "صلاحيات مُتحكم بها للأدوات.",
          "معرفة خاصة بالنشاط التجاري.",
          "تحويل إلى الفريق البشري.",
          "سجل المحادثات.",
          "إجراءات قابلة للتدقيق.",
          "رد آمن عند عدم توفر المعلومات.",
        ],
        cta: "اكتشف وكلاء الذكاء الاصطناعي",
      },
    },
    automation: {
      en: {
        heroTitle: "Make Everyday Workflows Work for You.",
        heroLead: "Connect business events, conditions, and actions without relying on repetitive manual work.",
        listTitle: "Automate Your Processes",
        list: [
          "New order notifications.",
          "Customer follow-ups.",
          "Low-stock alerts.",
          "Internal team notifications.",
          "Approved sales workflows.",
          "Operational reminders.",
          "Scheduled business reports.",
        ],
        engineTitle: "A Connected Workflow Engine",
        engineBody: "Create workflows that connect your business modules and supported integrations.",
        cta: "Explore Automation",
      },
      ar: {
        heroTitle: "اجعل سير العمل اليومي يعمل لصالحك.",
        heroLead: "اربط أحداث العمل والشروط والإجراءات دون الاعتماد على العمل اليدوي المتكرر.",
        listTitle: "أتمت عملياتك",
        list: [
          "إشعارات الطلبات الجديدة.",
          "متابعات العملاء.",
          "تنبيهات انخفاض المخزون.",
          "إشعارات الفريق الداخلية.",
          "مسارات مبيعات معتمدة.",
          "تذكيرات تشغيلية.",
          "تقارير أعمال مجدولة.",
        ],
        engineTitle: "محرك سير عمل مترابط",
        engineBody: "أنشئ مسارات عمل تربط وحدات عملك والتكاملات المدعومة.",
        cta: "اكتشف الأتمتة",
      },
    },
    commerce: {
      en: {
        heroTitle: "Your Commerce Operations, Connected.",
        heroLead: "Manage the essential parts of your online business through one connected environment.",
        listTitle: "Commerce Capabilities",
        list: [
          "Product and variant management.",
          "Storefront management.",
          "Order management.",
          "Customer records.",
          "Inventory visibility.",
          "Coupons and promotions.",
          "Customer engagement.",
          "Supported external store integrations.",
        ],
        moreTitle: "More Than an Online Store",
        moreBody: "Connect your storefront to customer engagement, automation, inventory, and business intelligence. This is the commerce core of the Start journey: your first product, your first order, your daily operations.",
        cta: "Explore Commerce",
      },
      ar: {
        heroTitle: "عمليات التجارة الخاصة بك، مترابطة.",
        heroLead: "أدر الجوانب الأساسية لعملك على الإنترنت من خلال بيئة واحدة مترابطة.",
        listTitle: "قدرات التجارة",
        list: [
          "إدارة المنتجات والمتغيرات.",
          "إدارة المتجر الإلكتروني.",
          "إدارة الطلبات.",
          "سجلات العملاء.",
          "رؤية المخزون.",
          "الكوبونات والعروض الترويجية.",
          "تفاعل العملاء.",
          "تكاملات المتاجر الخارجية المدعومة.",
        ],
        moreTitle: "أكثر من مجرد متجر إلكتروني",
        moreBody: "اربط متجرك بتفاعل العملاء والأتمتة والمخزون وذكاء الأعمال. هذه نواة التجارة في رحلة البداية: أول منتج، وأول طلب، وعملياتك اليومية.",
        cta: "اكتشف التجارة",
      },
    },
    bi: {
      en: {
        heroTitle: "Turn Business Data Into Better Decisions.",
        heroLead: "Understand what's happening across your business and make decisions based on meaningful information.",
        listTitle: "Business Visibility",
        list: [
          "Sales performance.",
          "Order trends.",
          "Customer activity.",
          "Product performance.",
          "Inventory indicators.",
          "Operational reports.",
          "Business KPIs.",
        ],
        actionTitle: "From Data to Action",
        actionBody: "Bring business information closer to the people who need it, helping teams understand performance and identify opportunities. This is the analysis step of the Grow journey: see what sells, what stalls, and where to act next.",
        cta: "Discover Business Intelligence",
      },
      ar: {
        heroTitle: "حوّل بيانات عملك إلى قرارات أفضل.",
        heroLead: "افهم ما يحدث في شركتك واتخذ قرارات مبنية على معلومات ذات قيمة.",
        listTitle: "رؤية الأعمال",
        list: [
          "أداء المبيعات.",
          "اتجاهات الطلبات.",
          "نشاط العملاء.",
          "أداء المنتجات.",
          "مؤشرات المخزون.",
          "التقارير التشغيلية.",
          "مؤشرات الأداء الرئيسية.",
        ],
        actionTitle: "من البيانات إلى التنفيذ",
        actionBody: "قرّب معلومات العمل من الأشخاص الذين يحتاجونها، لمساعدة الفرق على فهم الأداء وتحديد الفرص. هذه خطوة التحليل في رحلة النمو: اعرف ما يبيع وما يتوقف وأين تتحرك بعد ذلك.",
        cta: "اكتشف ذكاء الأعمال",
      },
    },
    integrations: {
      en: {
        heroTitle: "Your Existing Systems. Working Together.",
        heroLead: "OWS Intelligence is designed to connect with the tools your business already uses.",
        capTitle: "Integration Capabilities",
        caps: [
          "E-commerce platforms.",
          "Sales channels.",
          "Payment providers.",
          "Shipping providers.",
          "ERP and business systems.",
          "External APIs and webhooks.",
        ],
        statusLabel: "Planned / on request",
        principlesTitle: "Integration Principles",
        principles: [
          "Secure credential management.",
          "Controlled synchronization.",
          "Data validation.",
          "Retry and error handling.",
          "Clear synchronization logs.",
          "Tenant-level isolation.",
        ],
        note: "Only integrations explicitly marked as available are presented as live connections. Other integrations are labeled as planned, in development, or available on request.",
        cta: "Discuss Your Integration Needs",
      },
      ar: {
        heroTitle: "أنظمتك الحالية. تعمل معًا.",
        heroLead: "صُمم OWS Intelligence للاتصال بالأدوات التي تستخدمها شركتك بالفعل.",
        capTitle: "قدرات التكامل",
        caps: [
          "منصات التجارة الإلكترونية.",
          "قنوات البيع.",
          "مزودو الدفع.",
          "مزودو الشحن.",
          "أنظمة ERP وأنظمة الأعمال.",
          "واجهات برمجة التطبيقات الخارجية والـ webhooks.",
        ],
        statusLabel: "مخططة / عند الطلب",
        principlesTitle: "مبادئ التكامل",
        principles: [
          "إدارة آمنة لبيانات الاعتماد.",
          "مزامنة مُتحكم بها.",
          "التحقق من صحة البيانات.",
          "إعادة المحاولة ومعالجة الأخطاء.",
          "سجلات مزامنة واضحة.",
          "عزل على مستوى كل عميل.",
        ],
        note: "لا تُعرض كاتصالات مباشرة إلا التكاملات المحددة صراحةً كمتاحة، أما الباقي فيُشار إليه كمخطط أو قيد التطوير أو متاح عند الطلب.",
        cta: "ناقش احتياجات التكامل الخاصة بك",
      },
    },
    solutions: {
      en: {
        heroTitle: "Business Technology That Adapts to Your Needs.",
        cards: [
          { name: "Aspiring Entrepreneurs", text: "Go from idea to a working online business: store, products, prices, orders and customers in one place." },
          { name: "E-commerce Businesses", text: "Connect products, orders, customers, sales channels, and automation." },
          { name: "Retail Businesses", text: "Improve visibility across products, branches, inventory, and customer activity." },
          { name: "Growing SMEs", text: "Reduce disconnected tools and establish a connected operating environment." },
          { name: "Multi-Channel Businesses", text: "Bring supported customer communication and commerce workflows together." },
        ],
        cta: "Find Your Business Solution",
      },
      ar: {
        heroTitle: "تقنية أعمال تتكيف مع احتياجاتك.",
        cards: [
          { name: "رواد الأعمال الطموحين", text: "من الفكرة إلى مشروع يعمل عبر الإنترنت: المتجر والمنتجات والأسعار والطلبات والعملاء في مكان واحد." },
          { name: "شركات التجارة الإلكترونية", text: "اربط المنتجات والطلبات والعملاء وقنوات البيع والأتمتة." },
          { name: "شركات التجزئة", text: "حسّن الرؤية عبر المنتجات والفروع والمخزون ونشاط العملاء." },
          { name: "الشركات الصغيرة والمتوسطة النامية", text: "قلّل الأدوات المنفصلة وأنشئ بيئة تشغيل مترابطة." },
          { name: "الشركات متعددة القنوات", text: "اجمع قنوات التواصل المدعومة مع العملاء وسير عمل التجارة في مكان واحد." },
        ],
        cta: "اعثر على الحل المناسب لعملك",
      },
    },
    about: {
      en: {
        heroTitle: "Building Intelligent Software for Real Business Needs.",
        heroBody: "OWS Solutions is a software company building intelligent business tools for entrepreneurs and growing businesses. Our first product, OWS Intelligence, is an AI-powered business platform that connects commerce, operations, automation and reporting.",
        belief: "We believe technology should simplify the way businesses work — not add more complexity.",
        approachTitle: "Our approach is based on three principles:",
        principles: [
          { name: "Build with Purpose", text: "Create products that solve meaningful business problems." },
          { name: "Connect What Matters", text: "Bring business systems and information into a coherent environment." },
          { name: "Make Intelligence Practical", text: "Turn AI and data capabilities into useful everyday business outcomes." },
        ],
        visionTitle: "Our Vision",
        vision: "To build intelligent software ecosystems that help businesses across MENA operate, adapt, and grow.",
        missionTitle: "Our Mission",
        mission: "We want starting and running a business to need fewer tools and less guesswork.",
        closing: "From business idea to business growth.",
      },
      ar: {
        heroTitle: "نبني برمجيات ذكية لاحتياجات أعمال حقيقية.",
        heroBody: "OWS Solutions شركة برمجيات تبني أدوات أعمال ذكية لرواد الأعمال والشركات المتنامية. ومنتجنا الأول OWS Intelligence منصة أعمال مدعومة بالذكاء الاصطناعي تربط التجارة والعمليات والأتمتة والتقارير.",
        belief: "نؤمن بأن التقنية يجب أن تبسّط طريقة عمل الشركات، لا أن تضيف مزيدًا من التعقيد.",
        approachTitle: "نهجنا قائم على ثلاثة مبادئ:",
        principles: [
          { name: "نبني بهدف", text: "ننشئ منتجات تحل مشكلات أعمال حقيقية." },
          { name: "نربط ما يهم", text: "نجمع أنظمة الأعمال والمعلومات في بيئة متماسكة." },
          { name: "نجعل الذكاء عمليًا", text: "نحوّل قدرات الذكاء الاصطناعي والبيانات إلى نتائج أعمال يومية مفيدة." },
        ],
        visionTitle: "رؤيتنا",
        vision: "بناء منظومات برمجية ذكية تساعد الشركات في منطقة الشرق الأوسط وشمال أفريقيا على العمل والتكيف والنمو.",
        missionTitle: "مهمتنا",
        mission: "أن يحتاج بدء المشروع وتشغيله إلى أدوات أقل وتخمين أقل.",
        closing: "من فكرة المشروع إلى نموه.",
      },
    },
    pricing: {
      en: {
        heroTitle: "Choose the Right Way to Grow.",
        heroLead: "Flexible plans designed around your business needs.",
        plans: [
          { name: "Starter", tag: "For businesses beginning their digital operations.", points: ["Core workspace.", "Essential business tools.", "Basic automation limits.", "Standard support."] },
          { name: "Growth", tag: "For businesses managing more customers and operations.", points: ["Expanded platform capabilities.", "More automation workflows.", "Additional users and integrations.", "Advanced reporting."] },
          { name: "Business", tag: "For growing teams with connected operational needs.", points: ["Expanded usage limits.", "Advanced permissions.", "More integration options.", "Priority support."] },
          { name: "Enterprise", tag: "For organizations with advanced requirements.", points: ["Custom deployment and configuration options.", "Advanced access controls.", "Custom integration support.", "Dedicated service arrangements."] },
        ],
        ctaPrimary: "Compare Plans",
        ctaSecondary: "Contact Sales",
        todayTitle: "Available today",
        todaySetupTitle: "What needs setup",
        todayNow: [
          "The site and all its pages, in Arabic and English.",
          "A walkthrough of OWS Intelligence, arranged through the contact form."
        ],
        todaySetup: [
          "Your workspace: products, orders, customers and stock, set up with the team.",
          "Connections to your store, payments and shipping; self-service signup is not open yet."
        ],
        todayCta: "Talk to the team",
        note: "Pricing, quotas, included modules, and availability are finalized before publication. Contact our team for current details.",
      },
      ar: {
        heroTitle: "اختر الطريقة المناسبة للنمو.",
        heroLead: "خطط مرنة مصممة حول احتياجات عملك.",
        plans: [
          { name: "البداية", tag: "للشركات التي تبدأ عملياتها الرقمية.", points: ["مساحة عمل أساسية.", "أدوات أعمال أساسية.", "حدود أتمتة أساسية.", "دعم قياسي."] },
          { name: "النمو", tag: "للشركات التي تدير عددًا أكبر من العملاء والعمليات.", points: ["قدرات منصة موسعة.", "المزيد من مسارات الأتمتة.", "مستخدمون وتكاملات إضافية.", "تقارير متقدمة."] },
          { name: "الأعمال", tag: "للفرق النامية ذات الاحتياجات التشغيلية المترابطة.", points: ["حدود استخدام موسعة.", "صلاحيات متقدمة.", "خيارات تكامل أكثر.", "دعم ذو أولوية."] },
          { name: "المؤسسات", tag: "للمؤسسات ذات المتطلبات المتقدمة.", points: ["خيارات نشر وإعداد مخصصة.", "ضوابط وصول متقدمة.", "دعم تكامل مخصص.", "ترتيبات خدمة مخصصة."] },
        ],
        ctaPrimary: "قارن الخطط",
        ctaSecondary: "تواصل مع المبيعات",
        todayTitle: "المتاح اليوم",
        todaySetupTitle: "ما يحتاج إعدادًا",
        todayNow: [
          "الموقع وكل صفحاته، بالعربية والإنجليزية.",
          "عرض توضيحي لـ OWS Intelligence يُرتّب عبر نموذج التواصل."
        ],
        todaySetup: [
          "مساحة عملك: المنتجات والطلبات والعملاء والمخزون، تُجهّز مع الفريق.",
          "الربط بالمتجر والمدفوعات والشحن؛ والتسجيل الذاتي غير متاح بعد."
        ],
        todayCta: "تحدث مع الفريق",
        note: "الأسعار والحصص والوحدات المضمنة والتوفّر تُحدَّد نهائيًا قبل النشر. تواصل مع فريقنا لمعرفة التفاصيل الحالية.",
      },
    },
    overview: {
      en: {
        heroKicker: "Overview",
        heroTitle: "What OWS Intelligence is.",
        heroLead: "The short version: the company, the product, and who it is built for.",
        sections: [
          {
            title: "OWS Solutions and OWS Intelligence",
            points: [
              "OWS Solutions builds intelligent business software for entrepreneurs and growing companies in the Middle East and North Africa.",
              "OWS Intelligence is its product: one connected platform for commerce, operations, automation and reporting.",
              "The AI works from your own catalogue, orders and customer records, not from guesses."
            ],
            link: "Explore the platform",
            url: "https://omarmohamedalawa.github.io/ows-intelligence-site/"
          },
          {
            title: "Who it is for",
            points: [
              "Aspiring entrepreneurs: from an idea to a working online business.",
              "E-commerce businesses: products, orders, customers and sales channels connected.",
              "Retail businesses: visibility across products, branches, inventory and customers.",
              "Growing SMEs: fewer disconnected tools, one operating environment.",
              "Multi-channel businesses: customer communication and commerce in one place."
            ],
            link: "See the solutions",
            route: "solutions"
          },
          {
            title: "The problem it solves",
            points: [
              "Stock lives in a spreadsheet, orders in a notebook, customers in a phone.",
              "Orders and conversations get lost between separate tools.",
              "Nobody can see what is actually selling without chasing reports."
            ],
            link: "See how the Grow path fixes it",
            route: "grow"
          }
        ]
      },
      ar: {
        heroKicker: "نظرة عامة",
        heroTitle: "ما هو OWS Intelligence.",
        heroLead: "النسخة القصيرة: الشركة، والمنتج، ولمن بُني.",
        sections: [
          {
            title: "OWS Solutions وOWS Intelligence",
            points: [
              "تبني OWS Solutions برمجيات أعمال ذكية لرواد الأعمال والشركات النامية في الشرق الأوسط وشمال أفريقيا.",
              "OWS Intelligence هو منتجها: منصة واحدة مترابطة للتجارة والعمليات والأتمتة والتقارير.",
              "الذكاء الاصطناعي يعمل من كتالوجك وطلباتك وسجلات عملائك، لا من التخمين."
            ],
            link: "استكشف المنصة",
            url: "https://omarmohamedalawa.github.io/ows-intelligence-site/"
          },
          {
            title: "لمن",
            points: [
              "رواد الأعمال المبتدئون: من الفكرة إلى عمل إلكتروني يعمل.",
              "أعمال التجارة الإلكترونية: المنتجات والطلبات والعملاء وقنوات البيع مترابطة.",
              "أعمال التجزئة: رؤية أوضح للمنتجات والفروع والمخزون والعملاء.",
              "الشركات الصغيرة والمتوسطة النامية: أدوات أقل تنفصل، وبيئة تشغيل واحدة.",
              "الأعمال متعددة القنوات: تواصل العملاء والتجارة في مكان واحد."
            ],
            link: "اطلع على الحلول",
            route: "solutions"
          },
          {
            title: "المشكلة التي يحلها",
            points: [
              "المخزون في جدول، والطلبات في دفتر، والعملاء في الهاتف.",
              "الطلبات والمحادثات تضيع بين أدوات منفصلة.",
              "لا أحد يرى ما يبيع فعلًا دون مطاردة التقارير."
            ],
            link: "شوف كيف يحلها مسار النمو",
            route: "grow"
          }
        ]
      }
    },

    modules: {
      en: {
        heroKicker: "Modules",
        heroTitle: "The six modules.",
        heroLead: "One line each. Open any of them for the full page.",
        openLabel: "Open the page",
        items: [
          { name: "OWS Intelligence", one: "The platform itself: two journeys, one connected workspace.", url: "https://omarmohamedalawa.github.io/ows-intelligence-site/" },
          { name: "AI Agents", one: "AI that answers from your business knowledge and hands over to your team.", route: "ai-agents" },
          { name: "Automation", one: "Events, conditions and actions that run the routine work for you.", route: "automation" },
          { name: "Commerce", one: "Storefront, products, orders, customers and stock in one place.", route: "commerce" },
          { name: "Business Intelligence", one: "Reports and KPIs that turn your own data into decisions.", route: "bi" },
          { name: "Integrations", one: "Connects the tools you already use, with controlled sync.", route: "integrations" }
        ],
        note: "Integrations are added per project: the tools marked on the Integrations page are the ones available today, others on request.",
        noteRoute: "integrations",
        noteLink: "See which integrations are available"
      },
      ar: {
        heroKicker: "الوحدات",
        heroTitle: "الوحدات الست.",
        heroLead: "سطر واحد لكل وحدة. افتح أي واحدة لصفحتها الكاملة.",
        openLabel: "افتح الصفحة",
        items: [
          { name: "OWS Intelligence", one: "المنصة نفسها: مساران ومساحة عمل واحدة مترابطة.", url: "https://omarmohamedalawa.github.io/ows-intelligence-site/" },
          { name: "وكلاء الذكاء الاصطناعي", one: "ذكاء اصطناعي يجيب من معرفة عملك ويسلّم لفريقك.", route: "ai-agents" },
          { name: "الأتمتة", one: "أحداث وشروط وإجراءات تنفذ العمل المتكرر عنك.", route: "automation" },
          { name: "التجارة", one: "المتجر والمنتجات والطلبات والعملاء والمخزون في مكان واحد.", route: "commerce" },
          { name: "ذكاء الأعمال", one: "تقارير ومؤشرات تحوّل بياناتك إلى قرارات.", route: "bi" },
          { name: "التكاملات", one: "تربط الأدوات التي تستخدمها بالفعل، بمزامنة مضبوطة.", route: "integrations" }
        ],
        note: "التكاملات تُضاف حسب المشروع: الأدوات المعلَّمة على صفحة التكاملات هي المتاحة اليوم، وغيرها عند الطلب.",
        noteRoute: "integrations",
        noteLink: "اعرف التكاملات المتاحة"
      }
    },

    paths: {
      en: {
        heroKicker: "Paths",
        heroTitle: "How you start, and how you grow.",
        heroLead: "Two ways into the same platform. Each has its own page with the full steps.",
        sections: [
          {
            title: "Start: from idea to first sale",
            points: [
              "Define the business: the idea, the activity, the customer.",
              "Build the catalogue and the storefront: products, prices, variants.",
              "Set up operations, then open your sales channels and manage from one dashboard."
            ],
            link: "See the Start path",
            route: "start"
          },
          {
            title: "Grow: from scattered tools to one business",
            points: [
              "Connect the channels and data you already run.",
              "Centralise products, customers and orders in one workspace.",
              "Automate the repetitive work, then grow on what the reports show."
            ],
            link: "See the Grow path",
            route: "grow"
          }
        ],
        note: "Feasibility studies, suppliers and licensing happen outside the platform. We help you understand what each step needs."
      },
      ar: {
        heroKicker: "المسارات",
        heroTitle: "كيف تبدأ، وكيف تنمو.",
        heroLead: "طريقان إلى المنصة نفسها. لكل واحد صفحته بالخطوات الكاملة.",
        sections: [
          {
            title: "ابدأ: من الفكرة إلى أول بيع",
            points: [
              "حدد العمل: الفكرة والنشاط والعميل.",
              "ابنِ الكتالوج والمتجر: المنتجات والأسعار والخيارات.",
              "جهّز العمليات، ثم افتح قنوات البيع وأدر من لوحة واحدة."
            ],
            link: "شوف مسار البداية",
            route: "start"
          },
          {
            title: "انمُ: من أدوات متفرقة إلى عمل واحد",
            points: [
              "اربط القنوات والبيانات التي تديرها بالفعل.",
              "اجمع المنتجات والعملاء والطلبات في مساحة عمل واحدة.",
              "أتمت العمل المتكرر، ثم انمُ على ما تبيّنه التقارير."
            ],
            link: "شوف مسار النمو",
            route: "grow"
          }
        ],
        note: "دراسات الجدوى والموردون والتراخيص تحدث خارج المنصة. نساعدك على فهم ما تحتاجه كل خطوة."
      }
    },

    contact: {
      en: {
        heroTitle: "Let's Talk About Your Business.",
        heroLead: "Tell us what you're building, what challenges you're facing, and how your business operates.",
        heroBody: "Our team can help you explore the right OWS Intelligence capabilities for your needs.",
        fields: {
          name: "Full Name",
          business: "Business Name",
          email: "Work Email",
          country: "Country",
          type: "Business Type",
          improve: "What are you looking to improve?",
          message: "Message",
        },
        types: ["E-commerce", "Retail", "Growing SME", "Multi-Channel Business", "Other"],
        submit: "Send Inquiry",
        success: "Thank you. Your inquiry has been received and our team will get back to you soon.",
      },
      ar: {
        heroTitle: "لنتحدث عن عملك.",
        heroLead: "أخبرنا بما تبنيه، والتحديات التي تواجهك، وكيفية عمل شركتك.",
        heroBody: "يمكن لفريقنا مساعدتك في استكشاف قدرات OWS Intelligence المناسبة لاحتياجاتك.",
        fields: {
          name: "الاسم الكامل",
          business: "اسم الشركة",
          email: "البريد الإلكتروني للعمل",
          country: "الدولة",
          type: "نوع النشاط التجاري",
          improve: "ما الذي تتطلع إلى تحسينه؟",
          message: "الرسالة",
        },
        types: ["تجارة إلكترونية", "تجزئة", "شركة صغيرة أو متوسطة نامية", "شركة متعددة القنوات", "أخرى"],
        submit: "أرسل الاستفسار",
        success: "شكرًا لك. تم استلام استفسارك وسيتواصل معك فريقنا قريبًا.",
      },
    },
    start: {
      en: {
        heroTitle: "From Idea to Launch in Five Steps",
        heroLead: "The Start journey: everything you need to open your online business, in one connected platform.",
        steps: [
          { name: "Define Your Business", text: "Idea, activity type, target customer." },
          { name: "Build Your Business", text: "Products, prices, catalog, store." },
          { name: "Set Up Operations", text: "Orders, inventory, customers, payment and shipping methods." },
          { name: "Launch Your Sales", text: "Sales channels ready to receive customers." },
          { name: "Manage Your Business", text: "Sales, orders, performance from one dashboard." },
        ],
        outsideTitle: "What Happens Outside the Platform",
        outsidePoints: [
          "Feasibility study and business planning.",
          "Supplier and sourcing agreements.",
          "Licensing and legal registration.",
        ],
        note: "Some setup steps, such as feasibility studies, suppliers and licensing, happen outside the platform. We help you understand what you need at each step.",
        cta: "Start Your Journey",
      },
      ar: {
        heroTitle: "من الفكرة إلى الانطلاق في خمس خطوات",
        heroLead: "رحلة البداية: كل ما تحتاجه لإطلاق مشروعك عبر الإنترنت، في منصة واحدة مترابطة.",
        steps: [
          { name: "عرّف مشروعك", text: "الفكرة ونوع النشاط والعميل المستهدف." },
          { name: "ابنِ مشروعك", text: "المنتجات والأسعار والكتالوج والمتجر." },
          { name: "جهّز عملياتك", text: "الطلبات والمخزون والعملاء ووسائل الدفع والشحن." },
          { name: "أطلق مبيعاتك", text: "قنوات البيع جاهزة لاستقبال عملائك." },
          { name: "أدر مشروعك", text: "المبيعات والطلبات والأداء من لوحة واحدة." },
        ],
        outsideTitle: "ما يتم خارج المنصة",
        outsidePoints: [
          "دراسة الجدوى وتخطيط المشروع.",
          "الاتفاقات مع الموردين وتوفير البضاعة.",
          "التراخيص والتسجيل القانوني.",
        ],
        note: "بعض خطوات التأسيس، مثل دراسة الجدوى والموردين والتراخيص، تتم خارج المنصة. ونساعدك على معرفة ما تحتاجه في كل خطوة.",
        cta: "ابدأ رحلتك",
      },
    },
    grow: {
      en: {
        heroTitle: "Run Smarter. Grow Further.",
        heroLead: "The Grow journey: from scattered operations to one connected business.",
        problemsTitle: "What Scattered Operations Cost You",
        problems: [
          { name: "Never Lose a Customer to a Missed Order", text: "Every order and customer conversation lands in one place, so nothing gets lost between apps and notebooks." },
          { name: "Run Your Business in One Place", text: "Products, inventory, orders and customers, connected in a single workspace instead of five separate tools." },
          { name: "Know What Is Really Happening", text: "Sales, product and customer reports show you what sells, what stalls, and where to act next." },
        ],
        pathTitle: "The Path Forward",
        path: [
          { name: "Connect your channels and data.", text: "" },
          { name: "Centralize products, customers and orders.", text: "" },
          { name: "Automate repetitive work.", text: "" },
          { name: "Analyze performance and spot opportunities.", text: "" },
          { name: "Grow based on data.", text: "" },
        ],
        cta: "Grow Your Business",
      },
      ar: {
        heroTitle: "اعمل بذكاء أكبر. وانمُ أكثر.",
        heroLead: "رحلة النمو: من إدارة مشتتة إلى نشاط تجاري واحد مترابط.",
        problemsTitle: "ما تكلفه لك الإدارة المشتتة",
        problems: [
          { name: "لا تخسر عميلًا بسبب طلب ضائع", text: "كل طلباتك ومحادثات عملائك في مكان واحد، فلا يضيع شيء بين التطبيقات والدفاتر." },
          { name: "كل أعمالك من مكان واحد", text: "المنتجات والمخزون والطلبات والعملاء في مساحة عمل واحدة، بدلًا من خمس أدوات متفرقة." },
          { name: "اعرف ما يحدث فعلًا", text: "تقارير المبيعات والمنتجات والعملاء تُظهر لك ما يحقق مبيعات وما يتراجع وأين تتحرك بعد ذلك." },
        ],
        pathTitle: "الطريق إلى الأمام",
        path: [
          { name: "اربط قنواتك وبياناتك.", text: "" },
          { name: "وحّد المنتجات والعملاء والطلبات.", text: "" },
          { name: "أتمت الأعمال المتكررة.", text: "" },
          { name: "حلّل الأداء واكتشف الفرص.", text: "" },
          { name: "انمُ على أساس البيانات.", text: "" },
        ],
        cta: "طوّر مشروعك",
      },
    },
    soon: {
      en: { title: "Coming soon", body: "This page is being prepared." },
      ar: { title: "قريبًا", body: "هذه الصفحة قيد الإعداد." },
    },
  careers: {
  "en": {
    "heroTitle": "Careers at OWS Solutions",
    "heroLead": "We build intelligent business software for the Middle East and North Africa.",
    "sections": [
      {
        "title": "How we work",
        "body": "We are a small, focused team. We value clear writing, honest testing and software that respects the people who use it."
      },
      {
        "title": "Open roles",
        "body": "There are no open roles listed right now. When we hire, new roles are published on this page."
      },
      {
        "title": "Reach out",
        "body": "If you believe your work fits what we build, send us a note through the contact page and tell us what you would like to work on."
      }
    ]
  },
  "ar": {
    "heroTitle": "الوظائف في OWS Solutions",
    "heroLead": "نبني برمجيات أعمال ذكية لمنطقة الشرق الأوسط وشمال أفريقيا.",
    "sections": [
      {
        "title": "طريقة عملنا",
        "body": "فريق صغير ومركّز. نقدّر الكتابة الواضحة والاختبار الصادق والبرمجيات التي تحترم مستخدميها."
      },
      {
        "title": "الوظائف المتاحة",
        "body": "لا توجد وظائف معلنة حاليًا. عندما نوظّف، تُنشر الأدوار الجديدة على هذه الصفحة."
      },
      {
        "title": "تواصل معنا",
        "body": "إذا كنت ترى أن عملك يناسب ما نبنيه، أرسل لنا رسالة عبر صفحة التواصل وأخبرنا بما تحب أن تعمل عليه."
      }
    ]
  }
},
  docs: {
  "en": {
    "heroTitle": "Documentation",
    "heroLead": "Guides for setting up and running your business on OWS Intelligence.",
    "sections": [
      {
        "title": "What the documentation covers",
        "points": [
          "Getting started: your store, products, prices and first order.",
          "Daily operations: orders, inventory, customers and reports.",
          "Automation: rules, notifications and scheduled reports.",
          "AI agents: setup, controls and handoff to your team.",
          "Integrations: connecting supported external platforms."
        ]
      },
      {
        "title": "Availability",
        "body": "The full documentation library is published with the general availability of OWS Intelligence. Until then, book a demo and we will walk you through any workflow directly."
      }
    ]
  },
  "ar": {
    "heroTitle": "التوثيق",
    "heroLead": "أدلة لإعداد مشروعك وتشغيله على OWS Intelligence.",
    "sections": [
      {
        "title": "ما يغطيه التوثيق",
        "points": [
          "البدء: المتجر والمنتجات والأسعار وأول طلب.",
          "العمليات اليومية: الطلبات والمخزون والعملاء والتقارير.",
          "الأتمتة: القواعد والإشعارات والتقارير المجدولة.",
          "وكلاء الذكاء الاصطناعي: الإعداد والضوابط والتحويل إلى فريقك.",
          "التكاملات: ربط المنصات الخارجية المدعومة."
        ]
      },
      {
        "title": "التوفر",
        "body": "تُنشر مكتبة التوثيق الكاملة مع الإتاحة العامة لـ OWS Intelligence. حتى ذلك الحين، احجز عرضًا توضيحيًا وسنشرح لك أي سير عمل مباشرة."
      }
    ]
  }
},
  help: {
  "en": {
    "heroTitle": "Help Center",
    "heroLead": "Answers and support for OWS Intelligence.",
    "sections": [
      {
        "title": "Common topics",
        "points": [
          "Setting up your store and catalog.",
          "Managing orders, payments and delivery.",
          "Understanding reports and KPIs.",
          "Accounts, roles and team access."
        ]
      },
      {
        "title": "Get help",
        "body": "For any question, use the contact page and describe what you are trying to do. Our team answers every inquiry."
      }
    ]
  },
  "ar": {
    "heroTitle": "مركز المساعدة",
    "heroLead": "إجابات ودعم لـ OWS Intelligence.",
    "sections": [
      {
        "title": "موضوعات شائعة",
        "points": [
          "إعداد المتجر والكتالوج.",
          "إدارة الطلبات والمدفوعات والتوصيل.",
          "فهم التقارير ومؤشرات الأداء.",
          "الحسابات والأدوار وصلاحيات الفريق."
        ]
      },
      {
        "title": "احصل على المساعدة",
        "body": "لأي سؤال، استخدم صفحة التواصل وصف ما تحاول القيام به. فريقنا يجيب على كل استفسار."
      }
    ]
  }
},
  blog: {
  "en": {
    "heroTitle": "Blog",
    "heroLead": "Notes on commerce, operations and practical AI for businesses in the region.",
    "sections": [
      {
        "title": "What we write about",
        "points": [
          "Running an online business in the Middle East and North Africa.",
          "Practical automation for small and growing teams.",
          "Honest, controlled use of AI in daily operations."
        ]
      },
      {
        "title": "First articles",
        "body": "Our first articles are being prepared and will appear on this page."
      }
    ]
  },
  "ar": {
    "heroTitle": "المدونة",
    "heroLead": "مقالات عن التجارة والعمليات والذكاء الاصطناعي العملي لأعمال المنطقة.",
    "sections": [
      {
        "title": "عمّ نكتب",
        "points": [
          "إدارة مشروع عبر الإنترنت في الشرق الأوسط وشمال أفريقيا.",
          "الأتمتة العملية للفرق الصغيرة والنامية.",
          "استخدام صادق ومضبوط للذكاء الاصطناعي في العمليات اليومية."
        ]
      },
      {
        "title": "المقالات الأولى",
        "body": "مقالاتنا الأولى قيد الإعداد وستظهر على هذه الصفحة."
      }
    ]
  }
},
  status: {
  "en": {
    "heroTitle": "System Status",
    "heroLead": "Operational status for OWS Intelligence.",
    "sections": [
      {
        "title": "Live status",
        "body": "When OWS Intelligence is generally available, live operational status and incident history are published on this page."
      },
      {
        "title": "Report a problem",
        "body": "If you are evaluating the platform and something is not working, tell us through the contact page and we will look into it."
      }
    ]
  },
  "ar": {
    "heroTitle": "حالة النظام",
    "heroLead": "الحالة التشغيلية لـ OWS Intelligence.",
    "sections": [
      {
        "title": "الحالة المباشرة",
        "body": "عند الإتاحة العامة لـ OWS Intelligence، تُنشر الحالة التشغيلية المباشرة وسجل الأعطال على هذه الصفحة."
      },
      {
        "title": "الإبلاغ عن مشكلة",
        "body": "إذا كنت تقيّم المنصة وواجهت مشكلة، أخبرنا عبر صفحة التواصل وسننظر فيها."
      }
    ]
  }
},
  privacy: {
  "en": {
    "heroTitle": "Privacy Policy",
    "heroLead": "How this website handles information.",
    "sections": [
      {
        "title": "What this site collects",
        "body": "Browsing this website does not require an account. The site stores your language and theme preferences in your own browser only. It does not use advertising or tracking cookies."
      },
      {
        "title": "Contact inquiries",
        "body": "If you send us an inquiry through the contact page, the details you provide (such as your name, company and email) are used only to respond to your inquiry and are not sold or shared with advertisers."
      },
      {
        "title": "Product data",
        "body": "When you use OWS Intelligence as a customer, your business data stays under your account. Access inside our team is limited to what is needed to operate and support the service."
      },
      {
        "title": "Changes and contact",
        "body": "This policy is updated as the service evolves. Material changes are announced on this page. For any privacy question, use the contact page."
      }
    ]
  },
  "ar": {
    "heroTitle": "سياسة الخصوصية",
    "heroLead": "كيف يتعامل هذا الموقع مع المعلومات.",
    "sections": [
      {
        "title": "ما يجمعه هذا الموقع",
        "body": "تصفح هذا الموقع لا يتطلب حسابًا. يحفظ الموقع تفضيلات اللغة والمظهر في متصفحك فقط. ولا يستخدم ملفات تعريف ارتباط إعلانية أو تتبعية."
      },
      {
        "title": "استفسارات التواصل",
        "body": "إذا أرسلت لنا استفسارًا عبر صفحة التواصل، تُستخدم البيانات التي تقدمها (مثل اسمك وشركتك وبريدك الإلكتروني) فقط للرد على استفسارك، ولا تُباع ولا تُشارك مع المعلنين."
      },
      {
        "title": "بيانات المنتج",
        "body": "عند استخدامك OWS Intelligence كعميل، تبقى بيانات عملك تحت حسابك. ويقتصر وصول فريقنا إليها على ما يلزم لتشغيل الخدمة ودعمها."
      },
      {
        "title": "التغييرات والتواصل",
        "body": "تُحدَّث هذه السياسة مع تطور الخدمة، وتُعلن التغييرات الجوهرية على هذه الصفحة. لأي سؤال عن الخصوصية، استخدم صفحة التواصل."
      }
    ]
  }
},
  terms: {
  "en": {
    "heroTitle": "Terms of Service",
    "heroLead": "The terms for using this website and OWS Intelligence.",
    "sections": [
      {
        "title": "This website",
        "body": "The content of this website describes OWS Solutions and its product OWS Intelligence. It is provided for general information and does not constitute a binding offer."
      },
      {
        "title": "Using the product",
        "body": "Access to OWS Intelligence is granted under a separate agreement or an accepted plan. Each customer is responsible for the accuracy of the data they enter and for the activity under their account."
      },
      {
        "title": "Acceptable use",
        "body": "The service may not be used for unlawful activity, for sending unsolicited messages, or for attempts to access data belonging to other customers."
      },
      {
        "title": "Availability and changes",
        "body": "Features described as planned or on request are subject to change. These terms are updated as the service evolves, and the current version is published on this page."
      }
    ]
  },
  "ar": {
    "heroTitle": "شروط الخدمة",
    "heroLead": "شروط استخدام هذا الموقع وOWS Intelligence.",
    "sections": [
      {
        "title": "هذا الموقع",
        "body": "يصف محتوى هذا الموقع OWS Solutions ومنتجها OWS Intelligence. وهو مقدم للاطلاع العام ولا يشكل عرضًا ملزمًا."
      },
      {
        "title": "استخدام المنتج",
        "body": "يُمنح الوصول إلى OWS Intelligence بموجب اتفاق منفصل أو خطة مقبولة. وكل عميل مسؤول عن دقة البيانات التي يدخلها وعن النشاط الذي يتم تحت حسابه."
      },
      {
        "title": "الاستخدام المقبول",
        "body": "لا يجوز استخدام الخدمة في أي نشاط غير قانوني، أو في إرسال رسائل غير مرغوب فيها، أو في محاولات الوصول إلى بيانات عملاء آخرين."
      },
      {
        "title": "التوفر والتغييرات",
        "body": "القدرات الموصوفة كمخططة أو متاحة عند الطلب قابلة للتغيير. تُحدَّث هذه الشروط مع تطور الخدمة، وتُنشر النسخة الحالية على هذه الصفحة."
      }
    ]
  }
},
  cookies: {
  "en": {
    "heroTitle": "Cookie Policy",
    "heroLead": "What this site stores in your browser.",
    "sections": [
      {
        "title": "What we store",
        "points": [
          "Your language preference (English or Arabic).",
          "Your theme preference (light or dark)."
        ],
        "body": "These are stored in your browser's local storage so the site remembers your choices on your next visit. They never leave your device."
      },
      {
        "title": "What we do not use",
        "body": "This website does not use advertising cookies, analytics trackers or third-party tracking pixels."
      },
      {
        "title": "Your choice",
        "body": "You can clear these preferences at any time from your browser settings. The site works without them; it simply returns to the defaults."
      }
    ]
  },
  "ar": {
    "heroTitle": "سياسة ملفات تعريف الارتباط",
    "heroLead": "ما يخزنه هذا الموقع في متصفحك.",
    "sections": [
      {
        "title": "ما نخزنه",
        "points": [
          "تفضيل اللغة (العربية أو الإنجليزية).",
          "تفضيل المظهر (فاتح أو داكن)."
        ],
        "body": "تُخزن هذه التفضيلات في التخزين المحلي لمتصفحك حتى يتذكر الموقع اختياراتك في زيارتك التالية. ولا تغادر جهازك أبدًا."
      },
      {
        "title": "ما لا نستخدمه",
        "body": "لا يستخدم هذا الموقع ملفات تعريف ارتباط إعلانية، ولا أدوات تتبع تحليلية، ولا وحدات تتبع من طرف ثالث."
      },
      {
        "title": "خيارك",
        "body": "يمكنك مسح هذه التفضيلات في أي وقت من إعدادات متصفحك. يعمل الموقع بدونها، ويعود ببساطة إلى الإعدادات الافتراضية."
      }
    ]
  }
},
  },
  footer: {
    en: {
      tagline: "OWS Solutions - Intelligent software for modern business.",
      products: "Products",
      intelligence: "OWS Intelligence",
      company: "Company",
      paths: "Get Started",
      resources: "Resources",
      legal: "Legal",
      productLinks: [{ label: "OWS Intelligence", url: "https://omarmohamedalawa.github.io/ows-intelligence-site/" }, { label: "OWS Tour", url: "https://omarmohamedalawa.github.io/ows-tour-site/" }, { label: "OWS Tour VR", url: "https://omarmohamedalawa.github.io/apartment-vr-tour/", plain: true }, { label: "Pricing", route: "pricing" }],
      pathLinks: [{ label: "Solutions", route: "solutions" }, { label: "Start Your Journey", route: "start" }, { label: "Grow Your Business", route: "grow" }],
      companyLinks: [{ label: "About", route: "about" }, { label: "Contact", route: "contact" }, { label: "Careers", route: "careers" }],
      resourceLinks: [{ label: "Documentation", route: "docs" }, { label: "Help Center", route: "help" }, { label: "Blog", route: "blog" }, { label: "System Status", route: "status" }],
      legalLinks: [{ label: "Privacy Policy", route: "privacy" }, { label: "Terms of Service", route: "terms" }, { label: "Cookie Policy", route: "cookies" }],
      rights: "© OWS Solutions. All rights reserved.",
    },
    ar: {
      tagline: "OWS Solutions - برمجيات أعمال ذكية للمشاريع الحديثة.",
      products: "المنتجات",
      intelligence: "OWS Intelligence",
      company: "الشركة",
      paths: "ابدأ",
      resources: "الموارد",
      legal: "قانوني",
      productLinks: [{ label: "OWS Intelligence", url: "https://omarmohamedalawa.github.io/ows-intelligence-site/" }, { label: "OWS Tour", url: "https://omarmohamedalawa.github.io/ows-tour-site/" }, { label: "OWS Tour VR", url: "https://omarmohamedalawa.github.io/apartment-vr-tour/", plain: true }, { label: "الأسعار", route: "pricing" }],
      pathLinks: [{ label: "الحلول", route: "solutions" }, { label: "ابدأ رحلتك", route: "start" }, { label: "طوّر مشروعك", route: "grow" }],
      companyLinks: [{ label: "من نحن", route: "about" }, { label: "تواصل معنا", route: "contact" }, { label: "الوظائف", route: "careers" }],
      resourceLinks: [{ label: "التوثيق", route: "docs" }, { label: "مركز المساعدة", route: "help" }, { label: "المدونة", route: "blog" }, { label: "حالة النظام", route: "status" }],
      legalLinks: [{ label: "سياسة الخصوصية", route: "privacy" }, { label: "شروط الخدمة", route: "terms" }, { label: "سياسة ملفات تعريف الارتباط", route: "cookies" }],
      rights: "© OWS Solutions. جميع الحقوق محفوظة.",
    },
  },
};
