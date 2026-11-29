/* data.js - all site content in one place. Add a project, course, tool or link
   here and it appears on the site. Every string has an Arabic and an English
   version. No code lives in this file, only data. */

window.HEZZA_DATA = {
  "version": 1,
  "site": {
    "name": "محمود حزه",
    "nameEn": "Mahmoud Hezza",
    "owner": "محمود حزه",
    "ownerEn": "Mahmoud Hezza",
    "tagline": "مهندس عمارة بحرية وهندسة بحرية، مؤسس ShipOpt، وبدرّس أوتوكاد وذكاء اصطناعي",
    "taglineEn": "Naval architect and marine engineer, founder of ShipOpt, teaching AutoCAD and AI",
    "about": "أنا محمود حزه، مهندس عمارة بحرية وهندسة بحرية. أسست ShipOpt، وهي طريقة لتصميم السفن حسب احتياجات المالك باستخدام بحوث العمليات. وشاركت في تأسيس MBM Academy، وبدرّس كورسات أوتوكاد وذكاء اصطناعي أونلاين، وبقدّم قناة أرشيف الكورة عن تاريخ كرة القدم.",
    "aboutEn": "I am Mahmoud Hezza, a naval architect and marine engineer. I founded ShipOpt, an approach to ship design built around each owner's requirements using Operations Research. I co-founded MBM Academy, teach AutoCAD and AI courses online, and run the Arsheef ElKora channel about football history.",
    "photo": "assets/img/photo.jpg",
    "logoText": "MH",
    "whatsapp": "https://wa.me/201143696699",
    "email": "mailto:mahmoudahezza@gmail.com",
    "askUrl": "https://mahmoudahezza-max.github.io/mahmoudhezza/",
    "socials": [
      { "label": "GitHub", "labelEn": "GitHub", "url": "https://github.com/mahmoudahezza-max" },
      { "label": "YouTube", "labelEn": "YouTube", "url": "https://www.youtube.com/channel/UCIDNiOuz4AdS_bCLArHH00g" },
      { "label": "Facebook", "labelEn": "Facebook", "url": "https://www.facebook.com/profile.php?id=61596630460275" },
      { "label": "WhatsApp", "labelEn": "WhatsApp", "url": "https://wa.me/201143696699" },
      { "label": "Email", "labelEn": "Email", "url": "mailto:mahmoudahezza@gmail.com" }
    ]
  },
  "sections": [
    {
      "id": "projects",
      "title": "مشاريعي",
      "titleEn": "My Projects",
      "icon": "⚓",
      "desc": "مشاريع وأدوات بنيتها في الهندسة البحرية والتعليم.",
      "descEn": "Projects and tools I built in marine engineering and education.",
      "accent": "#0B1F3A",
      "items": [
        {
          "id": "itm-shipopt",
          "type": "link",
          "kind": "مشروع",
          "kindEn": "Project",
          "title": "ShipOpt",
          "titleEn": "ShipOpt",
          "desc": "طريقة لتصميم السفن حسب احتياجات المالك، باستخدام بحوث العمليات لتقييم سيناريوهات التصميم واختيار الحل الأمثل لكل مالك.",
          "descEn": "An owner-specific ship design optimization approach using Operations Research to evaluate design scenarios and find the best solution for each owner.",
          "url": "https://mahmoudahezza-max.github.io/ShipOpt/"
        },
        {
          "id": "itm-shipopt-calc",
          "type": "link",
          "kind": "أداة",
          "kindEn": "Tool",
          "title": "ShipOpt Calc",
          "titleEn": "ShipOpt Calc",
          "desc": "حاسبة مجانية لتصميم السفن، جرّبها بنفسك وشوف النتائج خطوة بخطوة.",
          "descEn": "A free ship design calculator. Try it yourself and follow the results step by step.",
          "url": "https://mahmoudahezza-max.github.io/ShipOpt-Calc/",
          "badge": "مجاني",
          "badgeEn": "Free",
          "badgeClass": "free"
        },
        {
          "id": "itm-mh-ai",
          "type": "link",
          "kind": "شات بوت",
          "kindEn": "Chatbot",
          "title": "Mahmoud Hezza AI",
          "titleEn": "Mahmoud Hezza AI",
          "desc": "شات بوت يعرف كل حاجة عني، اسأله عن شغلي وخبرتي وكورساتي.",
          "descEn": "A chatbot that knows everything about me. Ask it about my work, experience and courses.",
          "url": "https://mahmoudahezza-max.github.io/mahmoudhezza/",
          "badge": "مجاني",
          "badgeEn": "Free",
          "badgeClass": "free"
        },
        {
          "id": "itm-seminar",
          "type": "link",
          "kind": "سيمينار",
          "kindEn": "Seminar",
          "title": "إدارة التآكل التنبؤية والذاتية الشفاء",
          "titleEn": "Predictive and Self-Healing Corrosion Management",
          "desc": "موقع السيمينار بتاعي، فيه فيديو شرح بالعربي وفيديو بالإنجليزي والشرائح كاملة للتحميل.",
          "descEn": "My seminar site, with an Arabic explainer video, an English explainer video, and the full slides to download.",
          "url": "https://mahmoudahezza-max.github.io/Innovative-Predictive-and-Self-Healing-Corrosion-Management-System/"
        },
        {
          "id": "itm-mbm",
          "type": "link",
          "kind": "أكاديمية",
          "kindEn": "Academy",
          "title": "MBM Academy",
          "titleEn": "MBM Academy",
          "desc": "أكاديمية عملية في الأوتوكاد والذكاء الاصطناعي، مهندس بيساعد مهندس. شاركت في تأسيسها.",
          "descEn": "A practical academy for AutoCAD and AI, engineer helping engineer. I co-founded it.",
          "url": "https://www.facebook.com/profile.php?id=61596786310239"
        },
        {
          "id": "itm-solmara",
          "type": "link",
          "kind": "منصة تعلم",
          "kindEn": "Learning platform",
          "title": "SOLMARA",
          "titleEn": "SOLMARA",
          "desc": "تعلّم أونلاين باحتراف، كورسات عملية في الذكاء الاصطناعي والأوتوكاد.",
          "descEn": "Professional online learning, practical courses in AI and AutoCAD.",
          "url": "https://www.facebook.com/profile.php?id=61596777213853"
        },
        {
          "id": "itm-arsheef",
          "type": "link",
          "kind": "قناة يوتيوب",
          "kindEn": "YouTube channel",
          "title": "أرشيف الكورة",
          "titleEn": "Arsheef ElKora",
          "desc": "قناة يوتيوب عن قصص ولحظات تاريخية في كرة القدم.",
          "descEn": "A YouTube channel about historic football stories and moments.",
          "url": "https://www.youtube.com/channel/UCIDNiOuz4AdS_bCLArHH00g"
        }
      ]
    },
    {
      "id": "courses",
      "title": "كورساتي",
      "titleEn": "My Courses",
      "icon": "🎓",
      "desc": "كورسات أونلاين على Google Meet، عملية ومن الصفر.",
      "descEn": "Online courses on Google Meet, practical and from scratch.",
      "accent": "#2E7CF6",
      "items": [
        {
          "id": "itm-course-autocad",
          "type": "link",
          "kind": "كورس",
          "kindEn": "Course",
          "title": "أوتوكاد NAIRA",
          "titleEn": "AutoCAD NAIRA",
          "desc": "أوتوكاد من الصفر مع تطبيقات الذكاء الاصطناعي. 6 محاضرات أونلاين، والبداية 15 ديسمبر.",
          "descEn": "AutoCAD from scratch with AI applications. 6 online sessions, starting 15 December.",
          "url": "https://wa.me/201143696699",
          "badge": "600 جنيه",
          "badgeEn": "600 EGP",
          "badgeClass": "paid"
        },
        {
          "id": "itm-course-ai",
          "type": "link",
          "kind": "كورس",
          "kindEn": "Course",
          "title": "كورس الذكاء الاصطناعي",
          "titleEn": "AI Course",
          "desc": "إزاي تستخدم الذكاء الاصطناعي صح في حياتك اليومية، كتابة البرومبتات، ودمج الأدوات عشان ترفع أداءك.",
          "descEn": "How to use AI correctly in daily life, prompt writing, and combining tools to raise your performance.",
          "url": "https://wa.me/201143696699",
          "badge": "70 جنيه/محاضرة",
          "badgeEn": "70 EGP/session",
          "badgeClass": "paid"
        },
        {
          "id": "itm-course-mbm-autocad",
          "type": "link",
          "kind": "كورس",
          "kindEn": "Course",
          "title": "أوتوكاد في عصر الذكاء الاصطناعي",
          "titleEn": "AutoCAD in the AI Era",
          "desc": "الكورس الرئيسي في MBM Academy، أوتوكاد عملي بأدوات الذكاء الاصطناعي.",
          "descEn": "The flagship course at MBM Academy, practical AutoCAD with AI tools.",
          "url": "https://www.facebook.com/profile.php?id=61596786310239"
        }
      ]
    },
    {
      "id": "tools",
      "title": "أدوات مجانية",
      "titleEn": "Free Tools",
      "icon": "⚙",
      "desc": "أدوات وشات بوتات مجانية، استخدمها على طول.",
      "descEn": "Free tools and chatbots, use them right away.",
      "accent": "#0E7C7B",
      "items": [
        {
          "id": "itm-tool-calc",
          "type": "link",
          "kind": "أداة",
          "kindEn": "Tool",
          "title": "ShipOpt Calc",
          "titleEn": "ShipOpt Calc",
          "desc": "احسب التصميم الأمثل لسفينتك، مجاناً.",
          "descEn": "Calculate the optimal design for your ship, free.",
          "url": "https://mahmoudahezza-max.github.io/ShipOpt-Calc/",
          "badge": "مجاني",
          "badgeEn": "Free",
          "badgeClass": "free"
        },
        {
          "id": "itm-tool-mh-ai",
          "type": "link",
          "kind": "شات بوت",
          "kindEn": "Chatbot",
          "title": "Mahmoud Hezza AI",
          "titleEn": "Mahmoud Hezza AI",
          "desc": "اسأل عني وعن شغلي، والبوت يرد عليك.",
          "descEn": "Ask about me and my work, and the bot answers you.",
          "url": "https://mahmoudahezza-max.github.io/mahmoudhezza/",
          "badge": "مجاني",
          "badgeEn": "Free",
          "badgeClass": "free"
        },
        {
          "id": "itm-tool-seminar-bot",
          "type": "link",
          "kind": "شات بوت",
          "kindEn": "Chatbot",
          "title": "شات بوت السيمينار",
          "titleEn": "Seminar Chatbot",
          "desc": "شات بوت السيمينار، اسأله عن إدارة التآكل والحماية الذاتية.",
          "descEn": "The seminar chatbot. Ask it about corrosion management and self-healing.",
          "url": "https://mahmoudahezza-max.github.io/Innovative-Predictive-and-Self-Healing-Corrosion-Management-System/",
          "badge": "مجاني",
          "badgeEn": "Free",
          "badgeClass": "free"
        }
      ]
    },
    {
      "id": "videos",
      "title": "فيديوهاتي",
      "titleEn": "My Videos",
      "icon": "▶",
      "desc": "فيديوهات من قناتي وشروحات مشاريعي.",
      "descEn": "Videos from my channel and explainers for my projects.",
      "accent": "#3E6B8E",
      "items": [
        {
          "id": "itm-video-arsheef",
          "type": "video",
          "kind": "فيديو",
          "kindEn": "Video",
          "title": "أرشيف الكورة",
          "titleEn": "Arsheef ElKora",
          "desc": "قصص ولحظات تاريخية في كرة القدم، فيديوهات قصيرة.",
          "descEn": "Historic football stories and moments, in short videos.",
          "url": "https://www.youtube.com/channel/UCIDNiOuz4AdS_bCLArHH00g"
        },
        {
          "id": "itm-video-shipopt",
          "type": "video",
          "kind": "فيديو",
          "kindEn": "Video",
          "title": "شرح ShipOpt",
          "titleEn": "ShipOpt Explainers",
          "desc": "فيديو شرح بالعربي وفيديو بالإنجليزي لطريقة استخدام حاسبة ShipOpt.",
          "descEn": "An Arabic explainer video and an English one for using the ShipOpt calculator.",
          "url": "https://mahmoudahezza-max.github.io/ShipOpt-Calc/"
        }
      ]
    },
    {
      "id": "links",
      "title": "حساباتي ولينكاتي",
      "titleEn": "My Accounts and Links",
      "icon": "🔗",
      "desc": "كل حساباتي في مكان واحد.",
      "descEn": "All my accounts in one place.",
      "accent": "#38BDF8",
      "items": [
        {
          "id": "itm-link-github",
          "type": "link",
          "kind": "كود ومشاريع",
          "kindEn": "Code and projects",
          "title": "GitHub",
          "titleEn": "GitHub",
          "desc": "كل مشاريعي البرمجية والمواقع اللي بنيتها.",
          "descEn": "All my code projects and the sites I built.",
          "url": "https://github.com/mahmoudahezza-max"
        },
        {
          "id": "itm-link-youtube",
          "type": "link",
          "kind": "قناة يوتيوب",
          "kindEn": "YouTube channel",
          "title": "أرشيف الكورة",
          "titleEn": "Arsheef ElKora",
          "desc": "قناتي على يوتيوب عن تاريخ كرة القدم.",
          "descEn": "My YouTube channel about football history.",
          "url": "https://www.youtube.com/channel/UCIDNiOuz4AdS_bCLArHH00g"
        },
        {
          "id": "itm-link-facebook",
          "type": "link",
          "kind": "بروفايل",
          "kindEn": "Profile",
          "title": "Facebook",
          "titleEn": "Facebook",
          "desc": "بروفايلي الشخصي على فيسبوك.",
          "descEn": "My personal Facebook profile.",
          "url": "https://www.facebook.com/profile.php?id=61596630460275"
        },
        {
          "id": "itm-link-mbm",
          "type": "link",
          "kind": "صفحة",
          "kindEn": "Page",
          "title": "MBM Academy",
          "titleEn": "MBM Academy",
          "desc": "صفحة الأكاديمية على فيسبوك.",
          "descEn": "The academy page on Facebook.",
          "url": "https://www.facebook.com/profile.php?id=61596786310239"
        },
        {
          "id": "itm-link-solmara",
          "type": "link",
          "kind": "صفحة",
          "kindEn": "Page",
          "title": "SOLMARA",
          "titleEn": "SOLMARA",
          "desc": "صفحة سولمارا للتعلم أونلاين على فيسبوك.",
          "descEn": "The Solmara online learning page on Facebook.",
          "url": "https://www.facebook.com/profile.php?id=61596777213853"
        },
        {
          "id": "itm-link-whatsapp",
          "type": "link",
          "kind": "تواصل",
          "kindEn": "Contact",
          "title": "WhatsApp",
          "titleEn": "WhatsApp",
          "desc": "كلمني على واتساب للحجز والاستفسار.",
          "descEn": "Message me on WhatsApp for booking and questions.",
          "url": "https://wa.me/201143696699"
        },
        {
          "id": "itm-link-email",
          "type": "link",
          "kind": "تواصل",
          "kindEn": "Contact",
          "title": "Email",
          "titleEn": "Email",
          "desc": "راسلني على الإيميل.",
          "descEn": "Email me.",
          "url": "mailto:mahmoudahezza@gmail.com"
        }
      ]
    },
    {
      "id": "contact",
      "title": "تواصل معايا",
      "titleEn": "Contact Me",
      "icon": "✉",
      "desc": "عندك سؤال أو مشروع أو عايز تحجز كورس؟ كلمني.",
      "descEn": "Have a question, a project, or want to book a course? Talk to me.",
      "accent": "#2E7CF6",
      "items": []
    }
  ]
};
