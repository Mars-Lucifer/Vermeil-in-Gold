import { motion } from "motion/react";
import svgPaths from "../imports/svg-0sab9qnkvt";

// Для локальной разработки в Figma Make используйте figma:asset
// Для деплоя замените на обычные пути к изображениям в /public/images/
const IMAGES = {
  screen1: "/images/screen1.png",
  yummyanime: "/images/yummyanime-logo.png",
  mangalib: "/images/mangalib-logo.png",
  product1: "/images/product1.png",
  product2: "/images/product2.png",
  product3: "/images/product3.png",
  discord: "/images/discord-icon.png",
};

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Hero Section Components
function TagBadge({
  children,
  isAge = false,
  delay = 0,
}: {
  children: React.ReactNode;
  isAge?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      transition={{ duration: 0.5, delay }}
      className={`backdrop-blur-[4px] ${
        isAge ? "bg-[rgba(255,213,88,0.12)]" : "bg-[rgba(255,255,255,0.12)]"
      } content-stretch flex items-start px-3 md:px-4 lg:px-6 py-1.5 md:py-2 lg:py-3.5 rounded-[14px] md:rounded-[18px] shrink-0`}
    >
      <div
        aria-hidden="true"
        className={`absolute ${
          isAge
            ? "border-[rgba(255,213,88,0.36)]"
            : "border-[rgba(255,255,255,0.36)]"
        } border border-solid inset-0 pointer-events-none rounded-[14px] md:rounded-[18px]`}
      />
      <p
        className={`font-['Inter:Medium',sans-serif] font-medium leading-[1.12] not-italic relative shrink-0 text-sm md:text-base lg:text-[20px] ${
          isAge ? "text-[rgba(255,213,88,0.6)]" : "text-[rgba(255,255,255,0.6)]"
        } tracking-[-0.2px] whitespace-nowrap`}
      >
        {children}
      </p>
    </motion.div>
  );
}

function PlatformButton({
  platform,
  logo,
  url,
  delay = 0,
}: {
  platform: string;
  logo: string;
  url: string;
  delay?: number;
}) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.94)] hover:bg-white transition-all duration-300 relative rounded-[100px] shrink-0 w-full block cursor-pointer"
    >
      <div
        aria-hidden="true"
        className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[100px]"
      />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-2 md:gap-2.5 items-center justify-center px-4 md:px-5 lg:px-6 py-2.5 md:py-3 lg:py-3.5 relative w-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.12] not-italic relative shrink-0 text-[#070c17] text-base md:text-lg lg:text-2xl tracking-[-0.24px] whitespace-nowrap">
            {platform}
          </p>
          <div
            className={`relative shrink-0 size-5 md:size-6 lg:size-8 ${platform === "mangalib" ? "rounded-[6px]" : ""}`}
          >
            <img
              alt={`${platform} logo`}
              className={`absolute inset-0 max-w-none object-cover pointer-events-none size-full ${
                platform === "mangalib" ? "rounded-[6px]" : ""
              }`}
              src={logo}
            />
          </div>
        </div>
      </div>
    </motion.a>
  );
}

function HeroSection() {
  return (
    <div className="relative w-full h-[100vh] flex flex-col items-start justify-end overflow-hidden">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <img
          alt="Vermeil in Gold background"
          className="absolute h-full w-full object-cover"
          src={IMAGES.screen1}
        />
      </motion.div>

      {/* Gradient Overlay - убран blur, оставлен только градиент */}
      <div className="bg-gradient-to-b from-[rgba(6,11,20,0)] from-0% via-[rgba(6,11,20,0.3)] via-50% to-[rgba(6,11,20,0.85)] to-100% w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-4 md:gap-5 px-4 sm:px-6 md:px-8 lg:px-[100px] py-6 md:py-8 lg:py-[42px]">
          {/* Title and tags */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col gap-2.5 md:gap-3 w-full lg:w-auto lg:max-w-[793px]"
          >
            <div className="flex flex-wrap gap-1.5 md:gap-2 lg:gap-3">
              <TagBadge isAge delay={0.2}>
                18+
              </TagBadge>
              <TagBadge delay={0.3}>Сэйнэн</TagBadge>
              <TagBadge delay={0.4}>Школа</TagBadge>
              <TagBadge delay={0.5}>Этти</TagBadge>
              <TagBadge delay={0.6}>+3 тега</TagBadge>
            </div>
            <motion.h1
              variants={fadeInUp}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[1.12] not-italic text-white text-xl sm:text-2xl md:text-3xl lg:text-[42px] tracking-[-0.42px]"
            >
              Вермейл в золотом: Сильнейший маг проходит через магический мир с
              сильнейшей катастрофой
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.12] not-italic text-sm sm:text-base md:text-lg lg:text-2xl text-[rgba(255,255,255,0.6)] tracking-[-0.24px]"
            >
              Kinsou no Vermeil: Gakeppuchi Majutsushi wa Saikyou no Yakusai to
              Mahou Sekai wo Tsukisusumu
            </motion.p>
          </motion.div>

          {/* Platform buttons */}
          <div className="flex flex-col gap-3 md:gap-4 w-full sm:w-auto sm:min-w-[250px] md:min-w-[280px] lg:min-w-[340px]">
            <PlatformButton
              platform="yummyanime"
              logo={IMAGES.yummyanime}
              url="https://yummyanime.club/"
              delay={0.7}
            />
            <PlatformButton
              platform="mangalib"
              logo={IMAGES.mangalib}
              url="https://mangalib.me/"
              delay={0.8}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Info Section Components
function SmallTagBadge({
  children,
  isAge = false,
}: {
  children: React.ReactNode;
  isAge?: boolean;
}) {
  return (
    <div
      className={`backdrop-blur-[4px] ${
        isAge ? "bg-[rgba(255,213,88,0.06)]" : "bg-[rgba(255,255,255,0.06)]"
      } content-stretch flex items-start px-2.5 md:px-3 lg:px-4 py-1.5 md:py-2 lg:py-2.5 rounded-[12px] md:rounded-[14px] shrink-0`}
    >
      <p
        className={`font-['Inter:Medium',sans-serif] font-medium leading-[1.12] not-italic relative shrink-0 text-xs md:text-sm lg:text-base ${
          isAge ? "text-[rgba(255,213,88,0.6)]" : "text-[rgba(255,255,255,0.6)]"
        } tracking-[-0.16px] whitespace-nowrap`}
      >
        {children}
      </p>
    </div>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-[rgba(255,255,255,0.06)] flex-1 min-w-[140px] relative rounded-[20px] md:rounded-[24px]">
      <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-2.5 md:gap-3.5 items-start leading-[1.12] not-italic px-3 md:px-4 lg:px-6 py-3 md:py-3.5 relative w-full">
        <p className="relative shrink-0 text-xs md:text-sm text-[rgba(255,255,255,0.6)] tracking-[-0.14px] w-full">
          {title}
        </p>
        {items.map((item, index) => (
          <p
            key={index}
            className="relative shrink-0 text-sm md:text-base lg:text-[20px] text-white tracking-[-0.2px] w-full"
          >
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

function InfoSection() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
      className="w-full px-4 sm:px-6 md:px-8 lg:px-[100px] py-8 md:py-10 lg:py-12"
    >
      <div className="max-w-[590px]">
        <div className="flex flex-col gap-5 md:gap-6 lg:gap-8">
          <motion.h2
            variants={fadeInUp}
            className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[1.12] not-italic text-xl md:text-2xl lg:text-[32px] text-white tracking-[-0.32px]"
          >
            Общая информация
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="font-['Inter:Medium',sans-serif] font-medium leading-[1.3] md:leading-[1.2] lg:leading-[1.12] not-italic text-sm md:text-base lg:text-[20px] text-[rgba(255,255,255,0.6)] tracking-[-0.2px]"
          >
            Ученик магической школы Альто, отчаявшись сдать экзамен по призыву,
            случайно освобождает из древнего фолианта могущественную демонессу
            Вермейл. Заключив с ней контракт, парень обретает колоссальную силу,
            но оказывается втянут в череду опасных приключений и интриг, где ему
            предстоит не только стать великим магом, но и справиться с
            непредсказуемым характером своей новой спутницы.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <InfoCard title="Авторы" items={["Кота Амана", "Ёсукэ Умэдзу"]} />
              <InfoCard
                title="Год выпуска"
                items={["2018 (манга)", "2022 (аниме)"]}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <SmallTagBadge isAge>18+</SmallTagBadge>
              <SmallTagBadge>Сэйнэн</SmallTagBadge>
              <SmallTagBadge>Фэнтези</SmallTagBadge>
              <SmallTagBadge>Школа</SmallTagBadge>
              <SmallTagBadge>Экшн</SmallTagBadge>
              <SmallTagBadge>Этти</SmallTagBadge>
              <SmallTagBadge>Магия</SmallTagBadge>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// Products Section Components
function ExternalLinkIcon() {
  return (
    <div className="relative shrink-0 size-4">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g>
          <path
            d={svgPaths.p154e6c80}
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d={svgPaths.p22879fc0}
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function ProductCard({
  image,
  type,
  name,
  index,
}: {
  image: string;
  type: string;
  name: string;
  index: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeInUp}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className="flex-1 min-w-[250px] relative rounded-[20px] md:rounded-[24px]"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(255,255,255,0.36)] border-solid inset-0 pointer-events-none rounded-[20px] md:rounded-[24px]"
      />
      <div className="content-stretch flex flex-col gap-4 md:gap-5 items-start p-2.5 md:p-3 relative w-full">
        <div className="aspect-square relative rounded-[10px] md:rounded-[12px] shrink-0 w-full overflow-hidden">
          <img
            alt={name}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none rounded-[10px] md:rounded-[12px]"
            src={image}
          />
        </div>
        <div className="content-stretch flex flex-col font-medium gap-1.5 md:gap-2 items-start leading-[1.12] not-italic relative shrink-0 w-full">
          <p className="font-['Inter:Medium',sans-serif] relative shrink-0 text-xs md:text-sm text-[rgba(255,255,255,0.6)] tracking-[-0.14px] w-full">
            {type}
          </p>
          <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] relative shrink-0 text-sm md:text-base lg:text-[20px] text-white tracking-[-0.2px] w-full">
            {name}
          </p>
        </div>
        <motion.a
          href="#"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white hover:bg-gray-100 content-stretch flex gap-2 items-center justify-center px-4 py-2.5 relative rounded-[100px] shrink-0 w-full cursor-pointer transition-colors"
        >
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.12] not-italic relative shrink-0 text-[#070c17] text-sm tracking-[-0.14px] whitespace-nowrap">
            Купить
          </p>
          <ExternalLinkIcon />
        </motion.a>
      </div>
    </motion.div>
  );
}

function ProductsSection() {
  const products = [
    {
      image: IMAGES.product1,
      type: "Фигурка",
      name: "Vermeil in Gold Vermeil Bunny Ver. 1/4 Complete Figure(Released)",
    },
    {
      image: IMAGES.product2,
      type: "Футболка",
      name: "Vermeil Manga T-Shirt",
    },
    {
      image: IMAGES.product3,
      type: "Косплей",
      name: "Названия у этого нет",
    },
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
      className="w-full px-4 sm:px-6 md:px-8 lg:px-[100px] py-8 md:py-10 lg:py-12"
    >
      <div className="flex flex-col gap-5 md:gap-6 lg:gap-8">
        <motion.h2
          variants={fadeInUp}
          className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[1.12] not-italic text-xl md:text-2xl lg:text-[32px] text-white tracking-[-0.32px]"
        >
          Товары по аниме
        </motion.h2>
        <div className="flex flex-col md:flex-row gap-4 md:gap-5 items-stretch">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} index={index} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Footer Component
function Footer() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeIn}
      transition={{ duration: 0.6 }}
      className="w-full px-4 sm:px-6 md:px-8 lg:px-[100px] py-8 md:py-12 lg:py-16 border-t border-[rgba(255,255,255,0.36)]"
    >
      <div className="flex flex-col sm:flex-row gap-5 items-start justify-between">
        <div className="flex flex-col gap-3.5">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.12] not-italic text-base md:text-lg lg:text-[20px] text-white tracking-[-0.2px]">
            Контакты
          </p>
          <div className="flex gap-3 items-center">
            <div className="relative shrink-0 size-[26px]">
              <img
                alt="Discord"
                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                src={IMAGES.discord}
              />
            </div>
            <a
              href="https://t.me/Mars_Lucifer"
              className="font-['Inter:Medium',sans-serif] font-medium leading-[1.12] not-italic text-sm md:text-base text-white tracking-[-0.16px]"
            >
              Mars Lucifer
            </a>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.3] md:leading-[1.12] not-italic text-xs md:text-sm lg:text-base text-[rgba(255,255,255,0.6)] tracking-[-0.16px] max-w-[387px]">
          Сайт не связан с аниме и не является рекламой. Информация о товарах
          представлена в ознакомительных целях и не претендует на торговую
          марку.
        </p>
      </div>
    </motion.div>
  );
}

// Main App Component
export default function App() {
  return (
    <div className="bg-[#070c17] min-h-screen w-full overflow-x-hidden">
      <HeroSection />
      <InfoSection />
      <ProductsSection />
      <Footer />
    </div>
  );
}
