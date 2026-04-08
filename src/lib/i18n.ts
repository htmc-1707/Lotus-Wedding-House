import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        studio: "Studio",
        about: "About",
        journal: "Journal",
        reachUs: "Reach Us",
        signIn: "Sign In",
        signOut: "Sign Out"
      },
      hero: {
        title1: "Where ",
        titleHighlight1: "dreams",
        title2: " rise ",
        titleHighlight2: "through the silence.",
        subtitle: "We're designing tools for deep thinkers, bold creators, and quiet rebels. Amid the chaos, we build digital spaces for sharp focus and inspired work.",
        cta: "Begin Journey"
      },
      beauty: {
        badge: "Veo 3 Beauty Engine",
        title1: "The art of ",
        titleHighlight: "unspoken",
        title2: " beauty.",
        subtitle: "Experience the next generation of visual storytelling. Our beauty engine refines every frame to capture the raw emotion and cinematic depth of your vision.",
        cta: "View Showcase",
        specs: "Technical Specs",
        sideLabel: "Cinematic Fidelity • 8K Resolution"
      },
      footer: "© 2026 Lotus Studio • Powered by Veo 3"
    }
  },
  vi: {
    translation: {
      nav: {
        home: "Trang chủ",
        studio: "Studio",
        about: "Giới thiệu",
        journal: "Nhật ký",
        reachUs: "Liên hệ",
        signIn: "Đăng nhập",
        signOut: "Đăng xuất"
      },
      hero: {
        title1: "Nơi ",
        titleHighlight1: "những giấc mơ",
        title2: " thăng hoa ",
        titleHighlight2: "trong tĩnh lặng.",
        subtitle: "Chúng tôi thiết kế công cụ cho những người suy nghĩ sâu sắc, những nhà sáng tạo táo bạo và những kẻ nổi loạn thầm lặng. Giữa sự hỗn loạn, chúng tôi xây dựng không gian kỹ thuật số cho sự tập trung cao độ và công việc đầy cảm hứng.",
        cta: "Bắt đầu hành trình"
      },
      beauty: {
        badge: "Công nghệ Veo 3 Beauty",
        title1: "Nghệ thuật của vẻ đẹp ",
        titleHighlight: "không lời",
        title2: ".",
        subtitle: "Trải nghiệm thế hệ tiếp theo của kể chuyện qua hình ảnh. Công nghệ của chúng tôi tinh chỉnh từng khung hình để nắm bắt cảm xúc chân thực và chiều sâu điện ảnh trong tầm nhìn của bạn.",
        cta: "Xem bộ sưu tập",
        specs: "Thông số kỹ thuật",
        sideLabel: "Độ chân thực điện ảnh • Độ phân giải 8K"
      },
      footer: "© 2026 Lotus Studio • Cung cấp bởi Veo 3"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
