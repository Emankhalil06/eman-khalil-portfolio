import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Menu, X, BrainCircuit,
  Code2, Database, ChartNoAxesCombined, Sparkles, ExternalLink, GraduationCap,
  Award, BriefcaseBusiness, ChevronDown
} from 'lucide-react';
import './styles.css';

const PROFILE = {
  email: 'eman.jehad.khalil06@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eman-khalil-7778443a1/',
  github: 'https://github.com/Emankhalil06',
  kaggle: 'https://www.kaggle.com/emankhalil06',
};

const content = {
  en: {
    nav: ['Home', 'About', 'Skills', 'Projects', 'Journey', 'Certificates', 'Contact'],
    eyebrow: 'DATA SCIENCE · ARTIFICIAL INTELLIGENCE',
    greeting: "Hello, I'm",
    name: 'Eman Khalil',
    role: 'Data Science & AI Student',
    intro: 'I turn data into insights and ideas into practical digital solutions. I enjoy building intelligent applications, exploring machine learning, and learning by creating.',
    viewWork: 'Explore my work',
    contact: 'Get in touch',
    scroll: 'Scroll to explore',
    aboutTag: 'A little about me',
    aboutTitle: 'Curious mind. Analytical thinking. Creative building.',
    aboutText: "I’m a third-year Data Science and Artificial Intelligence student at Al al-Bayt University. I’m building my skills through hands-on projects in Python, data analysis, machine learning, and web development. I enjoy collaborating with teams and turning what I learn into useful products.",
    education: 'Education',
    degree: 'BSc in Data Science & Artificial Intelligence',
    university: 'Al al-Bayt University · Jordan',
    status: 'Third-year student · Expected graduation: 2028',
    skillsTag: 'What I work with',
    skillsTitle: 'Skills & technologies',
    skillsText: 'A growing toolkit for working with data, building models, and creating applications.',
    projectsTag: 'Selected work',
    projectsTitle: 'Projects I have built',
    projectsText: 'A selection of academic and practical projects. More work will be added as I grow.',
    certificatesTag: 'Learning journey',
    certificatesTitle: 'Certificates & training',
    certificatesText: 'Continuous learning through courses, workshops, and practical training.',
    contactTag: 'Let’s connect',
    contactTitle: 'Have a project or opportunity in mind?',
    contactText: 'I’m open to learning opportunities, internships, collaborations, and conversations about data and AI.',
    email: 'Email me',
    footer: 'Designed and built with curiosity.',
    present: 'Present',
    featured: 'FEATURED PROJECT',
    github: 'GitHub repository',
    projectPost: 'Project post on LinkedIn',
    details: 'Project details',
    caseStudyButton: 'View case study',
    caseStudyLabels: { problem: 'Problem', solution: 'Solution', role: 'My contribution', outcome: 'Outcome' },
    viewLinkedin: 'Connect on LinkedIn',
    downloadNote: 'Download my CV in ATS-friendly or designed format.',
    photoNote: 'Data Science & AI · Jordan',
    skills: [
      { icon: Code2, title: 'Programming', items: ['Python', 'C++', 'JavaScript'] },
      { icon: Database, title: 'Data & Databases', items: ['SQL', 'PostgreSQL', 'Pandas', 'NumPy'] },
      { icon: BrainCircuit, title: 'AI & Machine Learning', items: ['Scikit-learn', 'Regression', 'Classification', 'Model Evaluation'] },
      { icon: ChartNoAxesCombined, title: 'Tools & Development', items: ['Jupyter Notebook', 'VS Code', 'Git & GitHub', 'React', 'Vite'] }
    ],
    projects: [
      { number: '01', title: 'ROASTE-WEB', category: 'Personal Project · Coffee Brand Website', desc: 'Designed and developed a bilingual coffee-brand website with an editorial visual identity, product collection, locations section, and interactive browsing experience.', tags: ['React', 'Vite', 'GSAP', 'ScrollTrigger'], link: 'https://github.com/Emankhalil06/ROASTE-WEB', demo: 'https://lnkd.in/d55hZfif', image: '/images/roaste-home.webp', gallery: ['/images/roaste-home.webp','/images/roaste-menu.webp','/images/roaste-locations.webp','/images/roaste-footer.webp'], featured: true, caseStudy: { problem: 'A coffee brand needs a distinctive online presence where visitors can explore its products and locations.', solution: 'Created a bilingual, responsive website with a clear visual identity, product sections, location information, and animated interactions.', role: 'Personal project: handled the concept, visual design, and front-end implementation.', outcome: 'Delivered a working website experience. No user-testing or business-performance figures have been measured.' } },
      { number: '02', title: 'Smart Nabd', category: 'Team Concept · Individual Design & Development', desc: 'The concept was proposed by teammates; I independently handled the platform design and implementation. A bilingual healthcare guidance prototype with patient, doctor, nurse, and pharmacist experiences, Gemini AI integration, and PostgreSQL.', tags: ['Google Gemini AI', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'], link: 'https://github.com/Emankhalil06/smart-nabd', demo: 'https://lnkd.in/dEEhefrV', image: '/images/smart-nabd-home.webp', gallery: ['/images/smart-nabd-home.webp','/images/smart-nabd-patient.webp','/images/smart-nabd-records.webp'], caseStudy: { problem: 'The team wanted a unified digital concept for different healthcare roles and patient-facing guidance.', solution: 'Designed and implemented a bilingual prototype with experiences for patients, doctors, nurses, and pharmacists, including Gemini AI integration and PostgreSQL.', role: 'The concept was proposed by teammates; I handled the platform design and implementation.', outcome: 'Produced a functional prototype demonstrating the main role-based experiences and integrations. No clinical or user-impact results are claimed.' } },
      { number: '03', title: 'FinGenie — Smart Savings Assistant', category: 'Personal Project · Early-stage Prototype', desc: 'An early-stage personal project exploring a bilingual savings assistant interface with account registration and login flows. The prototype is not yet complete.', tags: ['Python', 'Streamlit'], link: 'https://github.com/Emankhalil06/team_findenie', demo: 'https://teamfindenie-ehfuqezaceqb45kyt4k2c2.streamlit.app', image: '/images/fingenie-app.webp', gallery: ['/images/fingenie-app.webp','/images/fingenie-register.webp','/images/fingenie-login.webp'], caseStudy: { problem: 'People may want a simple digital place to explore savings and organize a personal savings journey.', solution: 'Started an early-stage bilingual savings-assistant prototype with registration, login, and dashboard screens using Streamlit.', role: 'Personal project: explored the concept and built the current prototype screens.', outcome: 'An early prototype is available for exploration; the project is not complete and has no validated savings outcomes.' } },
      { number: '04', title: 'Polynomial Regression & Optimizers', category: 'Academic Project · Machine Learning', desc: 'Implemented polynomial regression and compared five optimization methods using the Concrete Compressive Strength dataset. This was completed as an academic assignment.', tags: ['Python', 'NumPy', 'Scikit-learn'], link: 'https://github.com/Emankhalil06/Polynomial-Regression-Optimizers', image: '', caseStudy: { problem: 'The assignment explored whether polynomial features could model concrete strength more effectively than a linear baseline, and how optimizers compare.', solution: 'Built degree-2 polynomial regression and implemented five optimizers in NumPy: Momentum GD, SGD, Mini-batch GD, RMSProp, and Adam.', role: 'Academic assignment; implemented and evaluated the regression and optimization work.', outcome: 'The best reported polynomial result reached R² = 0.7863, compared with 0.6281 for the linear baseline on the reported split.' } },
      { number: '05', title: 'Student Performance Analysis', category: 'Academic Team Project · OULAD', desc: 'A team project using the Open University Learning Analytics Dataset to prepare student data and study patterns associated with academic outcomes.', tags: ['Python', 'Pandas', 'OULAD'], link: '', image: '', caseStudy: { problem: 'Understanding patterns associated with student academic outcomes using learning analytics data.', solution: 'Worked with the Open University Learning Analytics Dataset (OULAD) and prepared the data for downstream analysis.', role: 'My assigned responsibility was data preparation within the team project.', outcome: 'Prepared and inspected the dataset for later analysis. No final predictive-performance result is stated here.' } },
      { number: '06', title: 'Multithreaded Sorting Application', category: 'Academic Team Project · Operating Systems', desc: 'A collaborative university project exploring multithreading and thread synchronization in a sorting application.', tags: ['Java', 'Threads', 'GitHub'], link: 'https://github.com/Emankhalil06/Multithreaded-Sorting-Application-', image: '', caseStudy: { problem: 'The project explores how a sorting task can be divided and processed concurrently while coordinating threads safely.', solution: 'Contributed to a Java multithreaded sorting application, including sorting-thread implementation and integration work.', role: 'Team leader; responsible for the sorting algorithm and thread implementation, with integration/testing coordination.', outcome: 'The team compiled and ran the application successfully during development. No speedup benchmark is claimed.' } }
    ],
    certificates: [
      { title: 'Python Programming', detail: '15 training hours' },
      { title: 'Practical Introduction to Data Analysis Using Python', detail: '5 training hours' },
      { title: 'Developing a Smart Tool for Building a Professional Profile', detail: '20-hour workshop · Crown Prince Foundation – Zarqa Office' },
      { title: 'Digital Prompt Engineering', detail: '3 training hours · 2026' },
      { title: 'How to Choose Your Technical Major with Confidence', detail: '2 training hours · 2026' },
      { title: 'National Technology and AI Forum 2025', detail: '4 hours · Certificate of appreciation for contributions with Afaaq Technology Team' },
      { title: 'ICDL', detail: 'Digital skills certification' },
      { title: 'Full Stack Development', detail: '30-hour training · In progress (Dec 2026 – Jan 2027)' }
    ]
  },
  ar: {
    nav: ['الرئيسية', 'نبذة عني', 'المهارات', 'المشاريع', 'رحلتي', 'الشهادات', 'تواصل'],
    eyebrow: 'علم البيانات · الذكاء الاصطناعي',
    greeting: 'مرحباً، أنا',
    name: 'إيمان خليل',
    role: 'طالبة علم البيانات والذكاء الاصطناعي',
    intro: 'أحوّل البيانات إلى رؤى والأفكار إلى حلول رقمية عملية. أستمتع ببناء التطبيقات الذكية واستكشاف تعلّم الآلة والتعلّم من خلال تنفيذ المشاريع.',
    viewWork: 'استعرض أعمالي',
    contact: 'تواصل معي',
    scroll: 'اكتشف المزيد',
    aboutTag: 'نبذة بسيطة عني',
    aboutTitle: 'فضول للتعلّم، تفكير تحليلي، وشغف بالبناء.',
    aboutText: 'أنا طالبة سنة ثالثة في تخصص علم البيانات والذكاء الاصطناعي في جامعة آل البيت. أعمل على تطوير مهاراتي من خلال مشاريع عملية في Python وتحليل البيانات وتعلّم الآلة وتطوير الويب. أحب العمل ضمن فريق وتحويل ما أتعلمه إلى منتجات مفيدة.',
    education: 'التعليم',
    degree: 'بكالوريوس علم البيانات والذكاء الاصطناعي',
    university: 'جامعة آل البيت · الأردن',
    status: 'طالبة سنة ثالثة · التخرج المتوقع: 2028',
    skillsTag: 'الأدوات التي أستخدمها',
    skillsTitle: 'المهارات والتقنيات',
    skillsText: 'مجموعة مهارات أعمل على تطويرها لتحليل البيانات وبناء النماذج والتطبيقات.',
    projectsTag: 'أعمال مختارة',
    projectsTitle: 'مشاريع عملت عليها',
    projectsText: 'مجموعة من المشاريع الأكاديمية والعملية، وسأضيف المزيد مع تطوري.',
    certificatesTag: 'رحلة التعلّم',
    certificatesTitle: 'الشهادات والتدريب',
    certificatesText: 'أحرص على تطوير معرفتي من خلال الدورات وورش العمل والتطبيق العملي.',
    contactTag: 'لنبقَ على تواصل',
    contactTitle: 'هل لديك فرصة أو فكرة مشروع؟',
    contactText: 'أرحب بفرص التعلّم والتدريب والتعاون والنقاشات المتعلقة بعلم البيانات والذكاء الاصطناعي.',
    email: 'راسلني',
    footer: 'صُمّم ونُفّذ بشغف للتعلّم.',
    present: 'حتى الآن',
    featured: 'المشروع الأبرز',
    github: 'مستودع GitHub',
    projectPost: 'منشور المشروع على LinkedIn',
    details: 'تفاصيل المشروع',
    caseStudyButton: 'عرض دراسة الحالة',
    caseStudyLabels: { problem: 'المشكلة', solution: 'الحل', role: 'مساهمتي', outcome: 'النتيجة' },
    viewLinkedin: 'تواصل عبر LinkedIn',
    downloadNote: 'حمّلي سيرتي الذاتية بنسخة مناسبة لأنظمة ATS أو نسخة بتصميم بصري.',
    photoNote: 'علم البيانات والذكاء الاصطناعي · الأردن',
    skills: [
      { icon: Code2, title: 'البرمجة', items: ['Python', 'C++', 'JavaScript'] },
      { icon: Database, title: 'البيانات وقواعد البيانات', items: ['SQL', 'PostgreSQL', 'Pandas', 'NumPy'] },
      { icon: BrainCircuit, title: 'الذكاء الاصطناعي وتعلّم الآلة', items: ['Scikit-learn', 'الانحدار', 'التصنيف', 'تقييم النماذج'] },
      { icon: ChartNoAxesCombined, title: 'الأدوات والتطوير', items: ['Jupyter Notebook', 'VS Code', 'Git & GitHub', 'React', 'Vite'] }
    ],
    projects: [
      { number: '01', title: 'ROASTE-WEB', category: 'مشروع شخصي · موقع علامة تجارية للقهوة', desc: 'صممت وطورت موقعاً ثنائي اللغة لعلامة قهوة، بهوية بصرية تحريرية، وقسم للمنتجات والفروع وتجربة تصفح تفاعلية.', tags: ['React', 'Vite', 'GSAP', 'ScrollTrigger'], link: 'https://github.com/Emankhalil06/ROASTE-WEB', demo: 'https://lnkd.in/d55hZfif', image: '/images/roaste-home.webp', gallery: ['/images/roaste-home.webp','/images/roaste-menu.webp','/images/roaste-locations.webp','/images/roaste-footer.webp'], featured: true, caseStudy: { problem: 'تحتاج علامة القهوة إلى حضور رقمي مميز يتيح للزوار استكشاف المنتجات والفروع.', solution: 'أنشأت موقعاً متجاوباً وثنائي اللغة بهوية بصرية واضحة وأقسام للمنتجات والفروع وتفاعلات حركية.', role: 'مشروع شخصي: توليت الفكرة والتصميم البصري وتنفيذ الواجهة الأمامية.', outcome: 'تم إنجاز تجربة موقع تعمل فعلياً. لم تُقَس نتائج استخدام أو مؤشرات أداء تجارية.' } },
      { number: '02', title: 'Smart Nabd', category: 'فكرة جماعية · التصميم والتنفيذ من عملي', desc: 'اقترح زملائي فكرة المشروع، وتوليت تصميم المنصة وتنفيذها بشكل مستقل. نموذج إرشاد صحي ثنائي اللغة يضم واجهات للمرضى والأطباء والممرضين والصيادلة، مع تكامل Gemini AI وقاعدة PostgreSQL.', tags: ['Google Gemini AI', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'], link: 'https://github.com/Emankhalil06/smart-nabd', demo: 'https://lnkd.in/dEEhefrV', image: '/images/smart-nabd-home.webp', gallery: ['/images/smart-nabd-home.webp','/images/smart-nabd-patient.webp','/images/smart-nabd-records.webp'], caseStudy: { problem: 'احتاج الفريق إلى تصور رقمي موحد يخدم أدواراً مختلفة في الرعاية الصحية ويوفر إرشاداً للمرضى.', solution: 'صممت ونفذت نموذجاً أولياً ثنائي اللغة يضم تجارب للمرضى والأطباء والممرضين والصيادلة، مع تكامل Gemini AI وPostgreSQL.', role: 'اقترح زملائي فكرة المشروع، وتوليت تصميم المنصة وتنفيذها.', outcome: 'تم إنتاج نموذج أولي يعمل ويعرض التجارب الأساسية للأدوار والتكاملات. لا ندّعي نتائج سريرية أو أثراً مثبتاً على المستخدمين.' } },
      { number: '03', title: 'FinGenie — Smart Savings Assistant', category: 'مشروع شخصي · نموذج أولي قيد التطوير', desc: 'مشروع شخصي في مرحلة مبكرة لاستكشاف واجهة مساعد ادخار ثنائي اللغة، مع واجهات إنشاء الحساب وتسجيل الدخول. المشروع لم يكتمل بعد.', tags: ['Python', 'Streamlit'], link: 'https://github.com/Emankhalil06/team_findenie', demo: 'https://teamfindenie-ehfuqezaceqb45kyt4k2c2.streamlit.app', image: '/images/fingenie-app.webp', gallery: ['/images/fingenie-app.webp','/images/fingenie-register.webp','/images/fingenie-login.webp'], caseStudy: { problem: 'قد يحتاج الأفراد إلى مساحة رقمية بسيطة لاستكشاف الادخار وتنظيم رحلتهم المالية الشخصية.', solution: 'بدأت نموذجاً أولياً ثنائي اللغة لمساعد ادخار، يضم شاشات إنشاء الحساب وتسجيل الدخول ولوحة التحكم باستخدام Streamlit.', role: 'مشروع شخصي: استكشفت الفكرة وطورت الشاشات الحالية للنموذج الأولي.', outcome: 'المتاح حالياً نموذج أولي مبكر للاستكشاف؛ المشروع غير مكتمل ولا توجد نتائج ادخار تم التحقق منها.' } },
      { number: '04', title: 'Polynomial Regression & Optimizers', category: 'مشروع أكاديمي · تعلّم الآلة', desc: 'تنفيذ الانحدار متعدد الحدود ومقارنة خمس طرق تحسين باستخدام بيانات مقاومة ضغط الخرسانة، ضمن واجب جامعي.', tags: ['Python', 'NumPy', 'Scikit-learn'], link: 'https://github.com/Emankhalil06/Polynomial-Regression-Optimizers', image: '', caseStudy: { problem: 'تناول الواجب إمكانية تمثيل قوة الخرسانة باستخدام خصائص متعددة الحدود ومقارنة أداء طرق التحسين.', solution: 'نفذت انحداراً متعدد الحدود من الدرجة الثانية وخمس طرق تحسين باستخدام NumPy: Momentum GD وSGD وMini-batch وRMSProp وAdam.', role: 'واجب أكاديمي؛ نفذت وقيّمت جزء الانحدار وطرق التحسين.', outcome: 'وصلت أفضل نتيجة متعددة الحدود مسجلة إلى R² = 0.7863 مقارنةً بـ 0.6281 للانحدار الخطي في تقسيم البيانات المستخدم.' } },
      { number: '05', title: 'Student Performance Analysis', category: 'مشروع جامعي جماعي · OULAD', desc: 'مشروع جماعي استخدم مجموعة بيانات Open University Learning Analytics Dataset لتجهيز بيانات الطلبة ودراسة الأنماط المرتبطة بالنتائج الأكاديمية.', tags: ['Python', 'Pandas', 'OULAD'], link: '', image: '', caseStudy: { problem: 'فهم الأنماط المرتبطة بالنتائج الأكاديمية للطلبة باستخدام بيانات تحليلات التعلّم.', solution: 'عملنا على مجموعة بيانات OULAD وجهزنا البيانات لاستخدامها في مراحل التحليل اللاحقة.', role: 'كانت مسؤوليتي المحددة ضمن الفريق هي تجهيز البيانات (Data Preparation).', outcome: 'تم تجهيز البيانات وفحصها لتكون أساساً للتحليل اللاحق. لا نذكر هنا نتيجة تنبؤية نهائية.' } },
      { number: '06', title: 'Multithreaded Sorting Application', category: 'مشروع جامعي جماعي · نظم التشغيل', desc: 'مشروع جامعي تعاوني يستكشف تعدد الخيوط ومزامنتها ضمن تطبيق لترتيب البيانات.', tags: ['Java', 'Threads', 'GitHub'], link: 'https://github.com/Emankhalil06/Multithreaded-Sorting-Application-', image: '', caseStudy: { problem: 'يستكشف المشروع كيفية تقسيم مهمة الترتيب ومعالجتها بالتوازي مع تنسيق عمل الخيوط بأمان.', solution: 'ساهمت في تطبيق Java للترتيب متعدد الخيوط، بما في ذلك تنفيذ خيوط الترتيب وأعمال التكامل.', role: 'قائدة الفريق؛ مسؤولة عن خوارزمية الترتيب وتنفيذ الخيوط، مع تنسيق التكامل والاختبار.', outcome: 'تم تجميع التطبيق وتشغيله بنجاح خلال التطوير. لم يتم ادعاء وجود قياس لتسارع الأداء.' } }
    ],
    certificates: [
      { title: 'Python Programming', detail: '15 ساعة تدريبية' },
      { title: 'Practical Introduction to Data Analysis Using Python', detail: '5 ساعات تدريبية' },
      { title: 'Developing a Smart Tool for Building a Professional Profile', detail: 'ورشة 20 ساعة · مؤسسة ولي العهد – مكتب الزرقاء' },
      { title: 'Digital Prompt Engineering', detail: '3 ساعات تدريبية · 2026' },
      { title: 'How to Choose Your Technical Major with Confidence', detail: 'ساعتان تدريبيتان · 2026' },
      { title: 'National Technology and AI Forum 2025', detail: '4 ساعات · شهادة تقدير للجهود مع فريق آفاق التكنولوجيا' },
      { title: 'ICDL', detail: 'شهادة مهارات رقمية' },
      { title: 'Full Stack Development', detail: 'تدريب 30 ساعة · قيد التنفيذ (ديسمبر 2026 – يناير 2027)' }
    ]
  }
};

function App() {
  const [lang, setLang] = useState('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState({});
  const [scrollProgress, setScrollProgress] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const roles = lang === 'ar'
      ? ['طالبة علم البيانات والذكاء الاصطناعي', 'مهتمة بتعلّم الآلة', 'مطوّرة حلول تعتمد على البيانات']
      : ['Data Science & AI Student', 'Machine Learning Enthusiast', 'Data-driven Developer'];
    let roleIndex = 0, charIndex = 0, deleting = false;
    let timer;
    const tick = () => {
      const word = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      setTypedRole(word.slice(0, Math.max(0, charIndex)));
      let delay = deleting ? 38 : 75;
      if (!deleting && charIndex === word.length) { deleting = true; delay = 1300; }
      else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 450);
    return () => clearTimeout(timer);
  }, [lang]);

  useEffect(() => {
    const moveCursor = (event) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener('pointermove', moveCursor, { passive: true });
    return () => window.removeEventListener('pointermove', moveCursor);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
    document.querySelectorAll('.section-heading, .about-text, .education-card, .skill-card, .project-card, .cert-item, .contact-panel').forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      observer.disconnect();
    };
  }, []);
  const t = content[lang];
  const rtl = lang === 'ar';

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className={rtl ? 'app rtl' : 'app'} dir={rtl ? 'rtl' : 'ltr'}>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />\n      <div className="cursor-glow" style={{ left: cursor.x, top: cursor.y }} />
      <header className="topbar">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); goTo('home'); }}>
          <span className="brand-mark">E<span>.</span></span>
          <span>EMAN KHALIL</span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {t.nav.map((item, i) => <button key={item} onClick={() => goTo(['home','about','skills','projects','journey','certificates','contact'][i])}>{item}</button>)}
        </nav>
        <div className="nav-actions">
          <button className="lang-toggle" onClick={() => setLang(rtl ? 'en' : 'ar')} aria-label="Switch language">
            {rtl ? 'EN' : 'عربي'} <ChevronDown size={14} />
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot" />{t.eyebrow}</div>
            <p className="hello">{t.greeting}</p>
            <h1>{t.name}<span className="name-dot">.</span></h1>
            <h2 className="typed-role">{typedRole}<span className="typing-caret">|</span></h2>
            <p className="hero-description">{t.intro}</p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => goTo('projects')}>{t.viewWork}<ArrowUpRight size={18} /></button>
              <button className="btn btn-ghost" onClick={() => goTo('contact')}>{t.contact}<Mail size={17} /></button>
              <a className="btn btn-ghost" href="/cv/eman-khalil-designed-cv.pdf" download>{rtl ? 'السيرة الذاتية' : 'Download CV'}<Download size={17} /></a><a className="btn btn-ghost" href="/cv/eman-khalil-ats-cv.pdf" download>{rtl ? 'نسخة ATS' : 'ATS Version'}<Download size={17} /></a>
            </div>
            <div className="social-row">
              <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              <a href={PROFILE.kaggle} target="_blank" rel="noreferrer">Kaggle</a>
              <span className="social-separator" />
              <span className="location-label">Jordan · {rtl ? 'الأردن' : 'Jordan'}</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="photo-frame">
              <div className="photo-placeholder">
                <img className="profile-photo" src="/profile.webp" alt="Eman Khalil" />
              </div>
            </div>
            <div className="float-card float-card-top"><BrainCircuit size={18} /><span>AI & ML</span><b>+</b></div>
            <div className="float-card float-card-bottom"><Database size={18} /><span>Data-driven</span><b>↗</b></div>
            <div className="hero-caption"><span className="caption-line" />{t.scroll}</div>
          </div>
        </section>

        <section className="section-shell about-section" id="about">
          <div className="section-heading">
            <span className="section-kicker">01 / {t.aboutTag}</span>
            <h2>{t.aboutTitle}</h2>
          </div>
          <div className="about-grid">
            <p className="about-text">{t.aboutText}</p>
            <div className="education-card">
              <div className="card-icon"><GraduationCap size={22} /></div>
              <div><span className="mini-label">{t.education}</span><h3>{t.degree}</h3><p>{t.university}</p><small>{t.status}</small></div>
            </div>
          </div>
        </section>

        <section className="section-shell stats-section" aria-label="Portfolio highlights">
          <div className="stats-grid">
            <div className="stat-card"><strong>06</strong><span>{rtl ? 'مشاريع مختارة' : 'Selected projects'}</span></div>
            <div className="stat-card"><strong>50+</strong><span>{rtl ? 'ساعة تدريب موثقة' : 'Training hours'}</span></div>
            <div className="stat-card"><strong>08</strong><span>{rtl ? 'دورات وشهادات' : 'Courses & certificates'}</span></div>
            <div className="stat-card"><strong>03</strong><span>{rtl ? 'مجالات تركيز' : 'Areas of focus'}</span></div>
          </div>
        </section>

        <section className="section-shell skills-section" id="skills">
          <div className="section-heading centered">
            <span className="section-kicker">02 / {t.skillsTag}</span>
            <h2>{t.skillsTitle}</h2>
            <p>{t.skillsText}</p>
          </div>
          <div className="skills-grid">
            {t.skills.map((skill, i) => {
              const Icon = skill.icon;
              return <article className="skill-card" key={skill.title} style={{ "--reveal-delay": `${i * 90}ms` }}>
                <div className="skill-card-top"><span className="skill-icon"><Icon size={22} /></span><span className="skill-index">0{i+1}</span></div>
                <h3>{skill.title}</h3>
                <div className="tag-list">{skill.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              </article>;
            })}
          </div>
        </section>

        <section className="section-shell projects-section" id="projects">
          <div className="section-heading">
            <span className="section-kicker">03 / {t.projectsTag}</span>
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsText}</p>
          </div>
          <div className="projects-grid">
            {t.projects.map((project) => <article className={project.featured ? 'project-card featured-project' : 'project-card'} key={project.number} style={{ "--reveal-delay": `${Number(project.number) * 90}ms` }}>
              <div className="project-top"><span className="project-number">{project.number}</span>{project.featured && <span className="featured-label"><Sparkles size={13} /> {t.featured}</span>}</div>
              <div className="project-content">
                {project.image && <img className="project-preview" src={project.image} alt={`${project.title} project screenshot`} loading="lazy" />}
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
                {project.link ? <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{t.github}<ArrowUpRight size={17} /></a> : <span className="project-link muted-link">{t.details}<ExternalLink size={16} /></span>}
                {project.demo && <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">{rtl ? 'عرض المشروع' : 'Live demo'}<ArrowUpRight size={17} /></a>}
                {project.caseStudy && <button className="case-study-toggle" type="button" aria-expanded={!!expandedProjects[project.number]} onClick={() => setExpandedProjects((current) => ({ ...current, [project.number]: !current[project.number] }))}>
                  {expandedProjects[project.number] ? (rtl ? 'إخفاء التفاصيل' : 'Hide case study') : t.caseStudyButton}
                  <ChevronDown size={16} className={expandedProjects[project.number] ? 'chevron-open' : ''} />
                </button>}
                {expandedProjects[project.number] && project.caseStudy && <div className="case-study-panel">
                  {Object.entries(project.caseStudy).map(([key, value]) => <div className="case-study-item" key={key}><h4>{t.caseStudyLabels[key]}</h4><p>{value}</p></div>)}
                </div>}
              </div>
              <div className="project-glow" />
            </article>)}
          </div>
        </section>

        <section className="section-shell timeline-section" id="journey">
          <div className="section-heading">
            <span className="section-kicker">04 / {rtl ? 'رحلتي' : 'My journey'}</span>
            <h2>{rtl ? 'التعلّم بالتجربة والممارسة.' : 'Learning by building.'}</h2>
            <p>{rtl ? 'محطات تعليمية ومشاريع ساهمت في تطوير مهاراتي.' : 'A few milestones that have shaped my learning journey.'}</p>
          </div>
          <div className="timeline">
            <article className="timeline-item"><span className="timeline-dot"/><div><small>{rtl ? 'حالياً' : 'Current'}</small><h3>{rtl ? 'علم البيانات والذكاء الاصطناعي' : 'Data Science & Artificial Intelligence'}</h3><p>{rtl ? 'جامعة آل البيت · طالبة سنة ثالثة' : 'Al al-Bayt University · Third-year student'}</p></div></article>
            <article className="timeline-item"><span className="timeline-dot"/><div><small>2026</small><h3>{rtl ? 'ورشة تطوير أداة ذكية لبناء ملف مهني' : 'Smart Professional Profile Workshop'}</h3><p>{rtl ? '20 ساعة تدريبية · مؤسسة ولي العهد' : '20-hour workshop · Crown Prince Foundation'}</p></div></article>
            <article className="timeline-item"><span className="timeline-dot"/><div><small>2026</small><h3>{rtl ? 'مشاريع تطبيقية في الذكاء الاصطناعي وتحليل البيانات' : 'Applied AI & Data Projects'}</h3><p>{rtl ? 'بناء نماذج تعلم آلة وتطبيقات والعمل ضمن فرق.' : 'Building machine learning models, applications, and collaborating in teams.'}</p></div></article>
          </div>
        </section>

        <section className="section-shell github-section">
          <div className="github-panel">
            <div><span className="section-kicker">GITHUB / OPEN SOURCE</span><h2>{rtl ? 'الكود يحكي قصة التعلّم.' : 'My work, in code.'}</h2><p>{rtl ? 'استكشف مستودعاتي ومشاريعي البرمجية على GitHub.' : 'Explore my repositories, experiments, and project code.'}</p></div>
            <a className="btn btn-primary" href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={18}/>{rtl ? 'زيارة GitHub' : 'Visit GitHub'}<ArrowUpRight size={17}/></a>
          </div>
        </section>

        <section className="section-shell certificates-section" id="certificates">
          <div className="section-heading">
            <span className="section-kicker">05 / {t.certificatesTag}</span>
            <h2>{t.certificatesTitle}</h2>
            <p>{t.certificatesText}</p>
          </div>
          <div className="cert-list">
            {t.certificates.map((cert, i) => <div className="cert-item" key={cert.title} style={{ "--reveal-delay": `${i * 75}ms` }}>
              <span className="cert-icon"><Award size={19} /></span>
              <div className="cert-copy"><h3>{cert.title}</h3><p>{cert.detail}</p></div>
              <span className="cert-count">0{i+1}</span>
            </div>)}
          </div>
        </section>

        <section className="section-shell contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" />
            <span className="section-kicker">06 / {t.contactTag}</span>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${PROFILE.email}`}>{t.email}<Mail size={17} /></a>
              <a className="btn btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer">{t.viewLinkedin}<Linkedin size={17} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-shell">
        <a className="brand" href="#home"><span className="brand-mark">E<span>.</span></span><span>EMAN KHALIL</span></a>
        <p>© {new Date().getFullYear()} Eman Khalil. {t.footer}</p>
        <a className="back-top" href="#home">↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
