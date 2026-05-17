// Arabic locale — see en.mjs for the data-shape contract.
//
// Translation principles applied here:
//
//   1. Not a literal rendering of the English. Each sentence was rewritten so
//      it would read naturally if read aloud by a native Arabic speaker —
//      idiomatic verb choices (e.g. "أبني" / "أصمّم"), Arabic comma "،" where
//      English uses ",", and connectors ("عبر"، "حيث"، "حين") that match how
//      tech-CV prose actually flows in MENA.
//
//   2. Tech vocabulary stays English — Databricks, PySpark, MLflow, Kafka,
//      Kubernetes, GraphQL, MongoDB, ETL, Smart Contracts, Actor model, etc.
//      These are the actual terms recruiters and engineers use in Arab tech
//      hubs; translating them would feel forced and hurt SEO.
//
//   3. Job titles also stay English ("Senior Data Engineer", "Data Architect")
//      — same reasoning as French: that's what recruiters search for.
//
//   4. Section labels follow Arabic CV conventions, not literal translations:
//        Experience  → الخبرة          (not "تجربة")
//        Skills      → المهارات
//        Education   → التعليم          (could be المؤهلات; chose التعليم)
//        Contact     → التواصل / لنتحدّث
//
//   5. Months use the MENA-standard Arabicization (يناير، فبراير، ...) rather
//      than the Levantine system (كانون الثاني، شباط، ...). Author is Algerian
//      and the audience is pan-MENA, so MENA-standard is the right register.
//
//   6. Numerals stay Western Arabic (50, 90, 30) — that's the dominant
//      convention in tech writing across the region.
//
//   7. Arrows in transformations use ← instead of → so the visual direction
//      matches the right-to-left reading flow (the CSS already flips the
//      bullet glyph; inline arrows in copy do it explicitly).
//
//   8. First-person verbs are masculine singular (matching the author).
//
//   9. cvFile points at the English PDF as a fallback until an Arabic PDF
//      ships — better than a 404 link, and Arabic-speaking recruiters in the
//      Paris market would expect an English CV anyway.

export default {
  htmlLang: "ar",
  dir: "rtl",
  ogLocale: "ar_AR",
  cvFile: "haroune_mohammedi_cv_en.pdf",

  meta: {
    title: "Haroune Mohammedi — Senior Data Engineer",
    description:
      "Senior Data Engineer مقيم في باريس. أكثر من 7 سنوات في تصميم خطوط بيانات بمقاييس كبيرة على Databricks وPySpark وKafka — جسر بين التنفيذ التقني والأثر التجاري.",
  },

  langSwitcher: {
    label: "اللغة",
    options: { en: "EN", fr: "FR", ar: "AR" },
  },

  nav: {
    about: "عن نفسي",
    experience: "الخبرة",
    skills: "المهارات",
    projects: "المشاريع",
    contact: "التواصل",
    cv: "تحميل السيرة",
    toggleMenu: "فتح القائمة",
  },

  hero: {
    // Kept English to preserve the brand typography and visual hierarchy of
    // the giant orange display heading across all locales.
    label: "باريس، فرنسا · مفتوح للفرص",
    roleLine1: "Senior Data",
    roleLine2: "Engineer.",
    taglineLead: "أبني خطوط بيانات",
    taglineAccent: "تُحوِّل البيانات إلى قيمة تجارية حقيقية.",
    greeting: "أنا",
    contactLabel: "تواصلوا معي عبر",
    socials: { email: "البريد", linkedin: "LinkedIn", github: "GitHub" },
    summary: `خلال السنوات السبع الماضية، عملتُ على بناء خطوط بيانات
      ضخمة تعتمد عليها الشركات في إنتاجها الفعلي. في Engie، يعني ذلك
      تصميم بنية تحتية تنقل
      <strong>أكثر من 50 مليون سجل يومياً</strong>
      من بيانات الطاقة عالية التردد على Databricks وPySpark، مع تحويل
      مهام ETL التي كانت تستغرق أسابيع إلى
      <strong>تنفيذ في أقل من ساعة</strong>.
      ما يهمّني أكثر هو الجسر بين القرارات التقنية ونتائج الأعمال:
      خطوط بيانات لا تنقل البيانات فحسب، بل تسلّمها بموثوقية،
      في وقتها، وبصيغة تستطيع الأعمال البناء عليها فوراً.`,
    stack: [
      { text: "PySpark" },
      { text: "Databricks" },
      { text: "Python" },
      { text: "Scala" },
      { text: "Apache Kafka" },
      { text: "Kubernetes", tone: "c" },
      { text: "GCP", tone: "c" },
    ],
    ctaPrimary: "اطلع على أعمالي",
    ctaCv: "تحميل السيرة",
    ctaSecondary: "تواصل معي",
    scroll: "للأسفل",
  },

  about: {
    label: "عن نفسي",
    title: "من أنا",
    paragraphs: [
      `أنا Senior Data Engineer مقيم في باريس، أتمتّع بـ
       <span class="hl">أكثر من 7 سنوات من الخبرة</span>
       في بناء أنظمة بيانات تعمل فعلاً في الإنتاج.`,
      `تركيزي الحالي على هندسة خطوط البيانات بمقاييس كبيرة باستخدام
       Databricks وPySpark. في Engie، أعمل مع بيانات استهلاك الطاقة
       عالية التردد — أكثر من 50 مليون سجل يومياً — وأصمّم خطوطاً
       يجب أن تكون سريعة، موثوقة، وقابلة للصيانة. اختصرتُ أوقات تنفيذ
       من أسابيع إلى ساعات عبر ترحيل مهام ETL القديمة، وحقّقتُ
       تحسينات تتجاوز 90% في الأداء عبر إعادة تصميم البنية.`,
      `أعمل عبر
       <span class="hl">دورة حياة المشروع كاملة</span>
       — من التحليل الوظيفي وتصميم البنية، إلى النشر ودعم الإنتاج.
       يهمّني فهم تحديات المجال بعمق، وردم الهوّة بين التنفيذ التقني
       واحتياجات الأعمال الحقيقية.`,
      `قبل ذلك، شاركتُ في بناء منصة MLOps من الصفر في BigMama Technology،
       وأمضيتُ سنوات معمّقاً في الأنظمة الموزّعة مع Scala وAkka وKafka.
       هذا الأساس لا يزال يشكّل طريقة تفكيري في بنية البيانات حتى اليوم.`,
      `منفتح على فرص Senior Data Engineer وData Architect حيث يسير
       <span class="hl">التميّز التقني والأثر التجاري</span>
       جنباً إلى جنب.`,
    ],
  },

  experience: {
    label: "الخبرة",
    title: "مسيرتي المهنية",
    items: [
      {
        period: "فبراير 2024 — حتى الآن",
        location: "باريس، فرنسا",
        role: "Senior Data Engineer",
        company: "Engie",
        bullets: [
          `تصميم وتنفيذ خطوط بيانات بمقاييس كبيرة تعالج
           <strong>أكثر من 50 مليون سجل يومياً</strong>
           من بيانات استهلاك الطاقة عالية التردد (فواصل 30 دقيقة) على
           Databricks/PySpark.`,
          `ترحيل مهام ETL القديمة من PL/SQL إلى PySpark على Databricks،
           مع خفض وقت التنفيذ
           <strong>من عدة أسابيع إلى بضع ساعات</strong>.`,
          `تحسين خطوط PySpark بنسبة
           <strong>تتجاوز 90% في الأداء</strong>
           (10 ساعات ← أقل من ساعة) عبر ضبط Spark، استراتيجيات
           التقسيم، وتصميم بنية قابلة للتوسع.`,
          `قيادة المشاريع من البداية إلى النهاية: التحليل الوظيفي،
           تصميم البنية، التطوير، الاختبار، النشر، ودعم الإنتاج.`,
          `ضمان جودة البيانات وموثوقيتها ورصدها في سياق بنية طاقة حرجة.`,
        ],
        tags: ["PySpark", "Databricks", "Python", "SQL"],
      },
      {
        period: "مايو 2022 — يناير 2024",
        location: "باريس، فرنسا",
        role: "Senior Data Engineer",
        company: "Quadratic",
        bullets: [
          `تصميم وتنفيذ
           <strong>خط بيانات لحظي لدمج بيانات البلوكشين</strong>،
           يزامن أحداث Smart Contracts على السلسلة مع MongoDB، ويربط
           بيانات Web3 بتطبيقات Web2.`,
          `تصميم مخطط MongoDB ونماذج البيانات المُحسَّنة لأداء
           الاستعلامات، عبر ترجمة هياكل أحداث البلوكشين الخام إلى
           وثائق نظيفة ومنظَّمة.`,
          `تحديد مخطط GraphQL وأنماط الوصول إلى البيانات لعرض بيانات
           العقود والمعاملات المنظَّمة لتطبيقات الواجهة الأمامية.`,
          `بناء مجموعات اختبار تكامل ووحدات آلية تضمن
           <strong>سلامة البيانات وموثوقية خط الدمج</strong>.`,
        ],
        tags: ["Python", "MongoDB", "GraphQL", "Web3"],
      },
      {
        period: "يوليو 2019 — أبريل 2022",
        location: "الجزائر العاصمة، الجزائر",
        role: "Senior Data Engineer",
        company: "BigMama Technology — منصة MLOps",
        bullets: [
          `مطوّر رئيسي لـ
           <strong>منصة MLOps مستقلّة عن مزوّد السحابة</strong>،
           مبنية على معايير مفتوحة (Docker، Kubernetes) وداعمة لـ GCP
           والاستضافة الذاتية والسحابة الهجينة — بلا اعتماد على بائع
           بعينه، كمبدأ.`,
          `دمج عميق لـ <strong>MLflow</strong> لتتبّع التجارب آلياً،
           و<strong>Seldon Core</strong> لخدمة النماذج بمقاييس قابلة
           للتوسع على Kubernetes.`,
          `تنفيذ تغليف ونشر النماذج بنقرة واحدة، يدعم TensorFlow
           وPyTorch وScikit-learn وغيرها.`,
          `تقييم ومقارنة أدوات MLOps مفتوحة المصدر، مع بناء خبرة
           معمَّقة عبر منظومة بنية ML التحتية.`,
        ],
        tags: ["Python", "MLflow", "Seldon Core", "Kubernetes", "Docker", "GCP"],
      },
      {
        period: "سبتمبر 2017 — يوليو 2019",
        location: "الجزائر العاصمة، الجزائر",
        role: "Data Engineer",
        company: "BigMama Technology — منصة الرصد الصحي",
        bullets: [
          `بناء ونشر
           <strong>منصة رصد صحي لحظي</strong>
           للمسنّين الذين يعيشون وحدهم، باستخدام Akka وSpark وKafka
           وElasticsearch وFirebase — التوافر العالي كان متطلباً إنسانياً،
           لا مجرّد رفاهية هندسية.`,
          `تطوير <strong>SDK داخلي بـ Scala</strong> يوحّد التكامل عبر
           التقنيات (Firebase، Kafka، Akka)، ما حسّن الاتساق عبر عدة
           مشاريع.`,
          `المساهمة في تصميم أنظمة موزَّعة معقّدة مبنية على
           <strong>نموذج الـ Actor</strong>.`,
          `أتمتة البنية التحتية الداخلية وتشديد الأمان عبر Ansible.`,
        ],
        tags: ["Scala", "Akka", "Kafka", "Spark", "Elasticsearch", "Ansible"],
      },
    ],
  },

  skills: {
    label: "المهارات",
    title: "ما أعمل به",
    domains: [
      {
        name: "البيانات والمعالجة",
        tags: ["PySpark", "Apache Spark", "Databricks", "Kafka", "Elasticsearch"],
      },
      {
        name: "اللغات البرمجية",
        tags: ["Python", "Scala", "SQL", "Shell"],
      },
      {
        name: "السحابة وDevOps والبنية التحتية",
        tags: ["Docker", "Kubernetes", "Gitlab CI/CD", "Linux", "Proxmox", "AWS", "GCP"],
      },
      {
        name: "قواعد البيانات وAPIs",
        tags: ["MongoDB", "GraphQL", "Flask", "Django"],
      },
    ],
  },

  projects: {
    label: "المشاريع",
    title: "ما أبنيه للمتعة",
    items: [
      {
        year: "2025 — حتى الآن · مشروع شخصي",
        name: "HomeLab",
        stack: ["Proxmox", "Ansible", "Python", "Linux"],
        desc: `كنتُ أحلم بـ HomeLab منذ سنوات. العام الماضي بنيتُه أخيراً،
          فصار مشروعي المفضّل.
          <br /><br />
          جزء من الدافع يخصّ الخصوصية — لستُ مرتاحاً للمقدار الذي تشغله
          حياتي الرقمية على بنى تحتية لا أتحكّم بها. الاستضافة الذاتية
          هي إجابتي. وجزء آخر يخصّ الاستقلالية — بياناتي وخدماتي موجودة
          لأنّي بنيتُها، لا لأنّ شركةً قرّرت الاستمرار في تقديمها.
          <br /><br />
          لكن قبل كلّ شيء، إنّه مختبري. حين أرغب في فهم تقنية ما، أنشرها
          بنفسي. مؤخراً كان ذلك يعني تشغيل
          <strong style="color: var(--cyan)">local LLMs</strong>
          على عتادي الخاص. استراتيجية النسخ الاحتياطي 3-2-1 تحفظ كلّ شيء
          في أمان. البنية التحتية كرمز، إمكانية التكرار، الصمود — نفس
          المبادئ التي أهتمّ بها مهنياً، مطبَّقةً في المنزل.`,
      },
      {
        year: "2018 · مشروع جامعي",
        name: "مشغّل فيديو يُتحكَّم به بالإيماءات",
        stack: ["Scala", "Akka", "Keras"],
        desc: `مشروع جامعي لا أزال فخوراً به — مشغّل فيديو يُتحكَّم به
          بالكامل عبر إيماءات اليد، مصمَّم كتطبيق تفاعلي موزَّع بالكامل.
          <br /><br />
          كشف الإيماءات، منطق التحكّم بالفيديو، وواجهة المستخدم — كلٌّ
          منها يعمل كـ
          <strong style="color: var(--cyan)">Akka actors</strong>
          مستقلّة تتواصل بشكل غير متزامن. Akka Remote تكفّل بالتوزيع بين
          المكوّنات. أمّا التعرّف على الإيماءات نفسه فكان شبكة عصبية
          مدرَّبة بـ Keras.
          <br /><br />
          كانت تجربتي الأولى في أخذ نموذج مدرَّب ودمجه في خط تطبيق حيّ.
          في ذلك الوقت لم يكن مصطلح MLOps في مفرداتي — لكنّ صلب التحدّي
          كان بالضبط ما سأقضي معه سنوات لاحقاً في BigMama.`,
      },
    ],
  },

  education: {
    label: "التعليم",
    title: "المسار الأكاديمي",
    items: [
      {
        degree: "دكتوراه في الذكاء الاصطناعي",
        degreeNote: "بدوام جزئي، قائمة حالياً",
        school:
          "جامعة هواري بومدين للعلوم والتكنولوجيا (USTHB)",
        note: "إدارة خدمات البيانات في البيئات السحابية المتعدّدة",
        period: "2019 — حتى الآن",
      },
      {
        degree: "ماجستير في الذكاء الاصطناعي",
        degreeNote: "",
        school:
          "جامعة هواري بومدين للعلوم والتكنولوجيا (USTHB)",
        note: "مشروع التخرّج: نظام توصية قائم على الرسوم البيانية",
        period: "2017 — 2019",
      },
      {
        degree: "ليسانس في علوم الحاسوب",
        degreeNote: "",
        school:
          "جامعة هواري بومدين للعلوم والتكنولوجيا (USTHB)",
        note: "مشروع التخرّج: التنبؤ بالعلاقات بين خدمات الويب باستخدام Spark — بالتعاون مع جامعة ميشيغان، الولايات المتحدة",
        period: "2014 — 2017",
      },
    ],
  },

  contact: {
    label: "لنتحدّث",
    titleLead: "تواصل",
    titleAccent: "معي.",
    sub: `منفتح على فرص Senior Data Engineer وData Architect في باريس وما
      حولها. مسرور دائماً بالحديث عن بنية البيانات، أو MLOps، أو الأنظمة
      الموزّعة.`,
    emailLabel: "mohammedi.haroun@gmail.com",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },

  footer:
    "Haroune Mohammedi · باريس، فرنسا · مبنيّ بحبٍّ وكثير من القهوة",
};
