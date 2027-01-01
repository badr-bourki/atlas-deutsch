// هوية Atlas Deutsch — «Atlas Peak / قمة أطلس»
// الرمز مرسوم يدويًا بـSVG: حرف A قمّة من قمم الأطلس، عارضته كتاب مفتوح
// يعلوه مسار صاعد، نجمة زليج مغربية ثمانية كشمس، ولمحة لبدة أسد أطلس
// في الجانب الأيسر. أطلس الأسد يبقى المرشد داخل المنصة، والرمز للهوية.
// نفس هندسة الرمز مستعملة في public/favicon.svg وpublic/icon.svg —
// إلا بدّلت الشكل هنا، بدّلو تما أيضًا.

export const BRAND = {
  night: "#0B2D4E", // Atlas Night Blue
  emerald: "#0E7A5E", // Moroccan Emerald
  terra: "#C85A3C", // Terracotta
  gold: "#E9B44C", // Saffron Gold
  sand: "#F3E8D3", // Warm Sand
  peach: "#F8C9A6", // Soft Peach
} as const;

type MarkVariant = "tile" | "plain" | "onDark";

/**
 * رمز قمة أطلس وحده.
 * - tile: على بلاطة زرقاء ليلية مدوّرة (navbar، فوتر، أيقونة تطبيق) — يقرأ جيدًا صغيرًا.
 * - plain: بلا خلفية، لخلفيات فاتحة.
 * - onDark: بلا خلفية، لخلفيات داكنة (الساق اليمنى رملية بدل الليلية).
 */
export function AtlasPeakMark({
  size = 44,
  variant = "tile",
  className,
  title,
}: {
  size?: number;
  variant?: MarkVariant;
  className?: string;
  /** إلا تعطى، الرمز يولّي صورة بعنوان لقارئ الشاشة؛ بلا بيه يبقى زخرفيًا. */
  title?: string;
}) {
  const rightLeg = variant === "plain" ? BRAND.night : variant === "onDark" ? BRAND.sand : BRAND.gold;
  const leftPage = variant === "plain" ? BRAND.peach : BRAND.sand;
  const rightPage = variant === "plain" ? BRAND.emerald : BRAND.peach;
  return (
    <svg
      viewBox="0 0 72 72"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {variant === "tile" && <rect width="72" height="72" rx="16" fill={BRAND.night} />}
      {/* ساقا حرف A / القمة */}
      <path d="M34 8 L34 35 L22 60 L10 60 Z" fill={BRAND.emerald} />
      <path d="M34 8 L59 60 L46 60 L34 35 Z" fill={rightLeg} />
      {/* لبدة الأسد: ثلاث خصلات تنساب على الجانب الأيسر من القمة */}
      <path d="M30 14 C20 24 13 40 11 59 C16 42 23 28 31 20 Z" fill={BRAND.terra} />
      <path d="M31 22 C24 31 19 45 18 59 C21 45 26 34 32 28 Z" fill={BRAND.gold} />
      <path d="M32 30 C27 38 24 48 23.5 59 C26 48 29 40 33 35 Z" fill={BRAND.peach} />
      {/* ثلج القمة */}
      <path d="M34 8 L39 18.5 L34 15.8 L29.5 19.5 Z" fill={BRAND.sand} />
      {/* العارضة: كتاب مفتوح بين الساقين */}
      <path d="M20.5 49.5 Q27.2 44.5 34 49.5 L34 59.5 Q27.2 57.2 20.5 59.5 Z" fill={leftPage} />
      <path d="M34 49.5 Q40.8 44.5 47.5 49.5 L47.5 59.5 Q40.8 57.2 34 59.5 Z" fill={rightPage} />
      <path d="M34 49.5 L34 59.5" stroke={BRAND.night} strokeWidth="1.6" strokeLinecap="round" />
      {/* المسار الصاعد فوق الكتاب: درجات، خطوة بخطوة نحو القمة */}
      <path
        d="M22 46 H28 V42.5 H34 V39 H40 V35.5 H46"
        fill="none"
        stroke={BRAND.terra}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="35.5" r="2.2" fill={BRAND.sand} stroke={BRAND.terra} strokeWidth="1.2" />
      {/* نجمة الزليج الثمانية كشمس */}
      <polygon
        points="54,6 55.4,10.7 59.7,8.3 57.3,12.6 62,14 57.3,15.4 59.7,19.7 55.4,17.3 54,22 52.6,17.3 48.3,19.7 50.7,15.4 46,14 50.7,12.6 48.3,8.3 52.6,10.7"
        fill={BRAND.gold}
      />
      <circle cx="54" cy="14" r="1.7" fill={variant === "plain" ? BRAND.sand : BRAND.night} />
    </svg>
  );
}

/**
 * الشعار الكامل: الرمز + اسم Atlas Deutsch.
 * tone="dark" لخلفيات داكنة (navbar والفوتر)، و"light" لخلفيات فاتحة.
 * الشرح يبقى بالعربية حدا الشعار، والاسم وحده باللاتينية.
 */
export function BrandLockup({
  size = 44,
  tone = "dark",
  tagline,
  hideTaglineOnMobile = false,
  className = "",
}: {
  size?: number;
  tone?: "dark" | "light";
  tagline?: string;
  /** في navbar الهاتف: الاسم وحده حتى لا يضيق الشريط. */
  hideTaglineOnMobile?: boolean;
  className?: string;
}) {
  return (
    <span className={`brand-lockup inline-flex items-center gap-2.5 ${className}`} dir="ltr">
      <AtlasPeakMark size={size} variant="tile" className="shrink-0 drop-shadow-sm" />
      <span className="leading-tight">
        <span
          className="font-brand block whitespace-nowrap font-extrabold tracking-tight"
          style={{ fontSize: Math.max(15, size * 0.42) }}
        >
          <span className={tone === "dark" ? "text-[var(--panel-text)]" : "text-[var(--brand-night)]"}>Atlas</span>{" "}
          <span className={tone === "dark" ? "text-[var(--gold)]" : "text-[var(--brand-emerald)]"}>Deutsch</span>
        </span>
        {tagline && (
          <span
            className={`${hideTaglineOnMobile ? "hidden min-[430px]:block" : "block"} whitespace-nowrap font-bold ${tone === "dark" ? "opacity-80" : "text-[var(--dim)]"}`}
            style={{ fontSize: Math.max(10, size * 0.24) }}
          >
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}
