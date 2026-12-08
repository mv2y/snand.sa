/**
 * سَنَد — ملف الإعدادات المركزي
 * غير هذا الملف فقط لتغيير إعدادات الإشعارات والموقع
 */

window.SNAND_CONFIG = {
  // ─── ntfy.sh إشعارات الإدارة ───
  // topic طويل عشوائي يعمل كسرّ — لا تشاركه علنًا
  // لإنشاء واحد جديد: افتح console واكتب crypto.randomUUID().replace(/-/g,'') أو استخدم مولد UUID
  ntfy: {
    topic: "snand-admin-a7f3k9m2p8q4w6z1x9c5v7b2n4m8q3w5", // ⚠️ غيّر هذا لقيمة عشوائية خاصة بك
    baseUrl: "https://ntfy.sh",
    // أولويات: min=1, low=2, default=3, high=4, max=5
    defaultPriority: 3,
    // وسوم للتصفية في تطبيق ntfy
    tags: {
      new_request: "new_request",
      new_user: "new_user",
      contact_admin: "email",
      admin_action: "warning",
      request_accepted: "white_check_mark",
      request_completed: "tada",
      error: "x"
    }
  },

  // ─── إعدادات الموقع ───
  site: {
    name: "سَنَد",
    tagline: "لأننا أقوى ببعض",
    description: "منصة مجتمعية تربط من يحتاج إلى مساعدة بمن يرغب في التطوع، حسب نوع الطلب والحي، بطريقة منظمة وسريعة.",
    url: "https://mv2y.github.io/snand.sa/",
    locale: "ar-SA",
    dir: "rtl"
  },

  // ─── أنواع الطلبات والأيقونات (SVG symbols) ───
  requestTypes: [
    { id: "delivery", label: "توصيل", icon: "delivery" },
    { id: "elderly", label: "مساعدة كبار السن", icon: "elderly" },
    { id: "education", label: "تعليم", icon: "education" },
    { id: "tech", label: "مساعدة تقنية", icon: "tech" },
    { id: "shopping", label: "تسوق", icon: "shopping" },
    { id: "other", label: "أخرى", icon: "other" }
  ],

  urgencyLevels: [
    { id: "urgent", label: "عاجل", priority: 0, color: "var(--red)" },
    { id: "medium", label: "متوسط", priority: 1, color: "var(--amber)" },
    { id: "low", label: "غير مستعجل", priority: 2, color: "var(--teal)" }
  ],

  requestStatuses: [
    { id: "open", label: "مفتوح", class: "" },
    { id: "in_progress", label: "قيد التنفيذ", class: "run" },
    { id: "completed", label: "مكتمل", class: "ok" },
    { id: "cancelled", label: "ملغي", class: "off" }
  ],

  // ─── أحياء/مناطق (للاختيار القابل للبحث) ───
  neighborhoods: [
    "حي الروضة", "حي النزهة", "حي الملقا", "حي الياسمين", "حي العقيق",
    "حي الغدير", "حي الصحافه", "حي الملك فهد", "حي العليا", "حي السفارات",
    "حي الحمراء", "حي السلام", "حي الوادي", "حي قرطبة", "حي الاندلس",
    "حي الربيع", "حي النرجس", "حي النفل", "حي العارض", "حي نمار",
    "حي شبرا", "حي طيبة", "حي بدر", "حي أحد", "حي العزيزية",
    "حي المنصورة", "حي المنار", "حي الرحمانية", "حي الشفا", "حي لبن"
  ],

  // ─── حماية السبام لنموذج التواصل ───
  spamProtection: {
    honeypotFieldName: "website_url", // حقل مخفي للبوتات
    minSubmitIntervalMs: 30000, // 30 ثانية بين إرسالات نفس المتصفح
    maxLength: {
      name: 80,
      contact: 100,
      message: 2000
    }
  },

  // ─── مفاتيح التخزين المحلي ───
  storageKeys: {
    prefix: "sanad_",
    users: "users",
    requests: "requests",
    log: "log",
    session: "session",
    theme: "theme",
    adminSession: "sanad_admin",
    notificationQueue: "notification_queue",
    lastContactSubmit: "last_contact_submit"
  },

  // ─── كلمات مرور الإدارة (hash فقط — لا تضع كلمة المرور الحقيقية) ───
  // تم إنشاؤه بـ: await hash("admin123") — غيّرها بكلمة مرور قوية
  adminPasswordHash: "f0d682b91b9315d4ee8b8dac2fedac8493e254c5f146f60e94316fb1a792722d"
};

// دالة مساعدة لتوليد UUID عشوائي (للاستخدام في الكونسول)
// crypto.randomUUID().replace(/-/g, '')