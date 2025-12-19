
import { TranslationSet, Product } from './types';

export const TRANSLATIONS: Record<'TH' | 'EN', TranslationSet> = {
  TH: {
    nav_home: 'หน้าแรก',
    nav_shop: 'สินค้าทั้งหมด',
    nav_catalog: 'แคตตาล็อก',
    nav_campaign: 'แคมเปญ',
    nav_contact: 'ติดต่อเรา',
    hero_title: 'MARATI STORE',
    hero_subtitle: 'นิยามใหม่ของผ้าไหมไทยร่วมสมัย',
    brand_story_title: 'เรื่องราวของแบรนด์',
    brand_story_content: 'MARATI STORE คือแบรนด์ผ้าไหมไทยที่มุ่งถ่ายทอดเสน่ห์ของหัตถศิลป์ไทยสู่สายตาโลก เราคัดสรรผ้าไหมแท้ ทอมืออย่างประณีต โดยช่างฝีมือท้องถิ่น ผสานภูมิปัญญาดั้งเดิมเข้ากับการออกแบบร่วมสมัย เพื่อให้ผ้าไหมไทยสามารถสวมใส่ได้จริงในชีวิตประจำวัน และเป็นที่ยอมรับในระดับสากล ทุกผืนไม่เพียงสะท้อนความงดงาม แต่ยังบอกเล่าเรื่องราวของวัฒนธรรม ความใส่ใจ และคุณค่าของความเป็นไทย',
    featured_products: 'คอลเลคชั่นแนะนำ',
    view_all: 'ดูสินค้าทั้งหมด',
    contact_us: 'ติดต่อเรา',
    contact_form_name: 'ชื่อ-นามสกุล',
    contact_form_email: 'อีเมล',
    contact_form_message: 'ข้อความของคุณ',
    contact_form_submit: 'ส่งข้อมูลติดต่อ',
  },
  EN: {
    nav_home: 'HOME',
    nav_shop: 'SHOP ALL',
    nav_catalog: 'CATALOG',
    nav_campaign: 'CAMPAIGN',
    nav_contact: 'CONTACT US',
    hero_title: 'MARATI STORE',
    hero_subtitle: 'The New Era of Contemporary Thai Silk',
    brand_story_title: 'Our Heritage',
    brand_story_content: 'MARATI STORE is a Thai silk brand dedicated to bringing the beauty of Thai craftsmanship to the global stage. Each piece is crafted from authentic handwoven silk, blending traditional techniques with modern design. Our silk is created to be timeless, wearable, and meaningful — a reflection of culture, care, and elegance.',
    featured_products: 'Featured Collections',
    view_all: 'View All Products',
    contact_us: 'Contact Us',
    contact_form_name: 'Full Name',
    contact_form_email: 'Email Address',
    contact_form_message: 'Your Message',
    contact_form_submit: 'Send Inquiry',
  }
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name_th: 'ชุดสไบไหมมัดหมี่ สีน้ำเงินไพล',
    name_en: 'Royal Blue Mudmee Silk Wrap',
    price: 15900,
    image: 'https://instasize.com/api/image/289491573b3e011e46162d6206a41a71d711e59a15027a41a9b618b593848fad.jpeg',
    description_th: 'ผ้าไหมมัดหมี่ทอมือดีไซน์ไหล่เดี่ยว สง่างามอย่างไทยร่วมสมัย',
    description_en: 'Handwoven Mudmee silk with a modern one-shoulder drape, elegant and timeless.'
  },
  {
    id: '2',
    name_th: 'ผ้าถุงมัดหมี่สีเขียวน้ำทะเล ร่วมสมัย',
    name_en: 'Teal Ocean Mudmee Silk Skirt',
    price: 9500,
    image: 'https://instasize.com/api/image/48183523d954ebf359bdb83c15d05d9d8613c689b055dc0a806484593c23e16a.jpeg',
    description_th: 'ผ้าไหมมัดหมี่ทอลายโบราณ ตัดเย็บทรงสอบทันสมัย',
    description_en: 'Traditionally woven silk skirt with a sleek, modern pencil silhouette.'
  },
  {
    id: '3',
    name_th: 'เสื้อทวีดผสมไหมไทย ดีไซน์ฟิวชั่น',
    name_en: 'Tweed & Thai Silk Fusion Top',
    price: 6200,
    image: 'https://instasize.com/api/image/743b3feed399745fb4041872db1da5935bf3a0906a4d96d71d1c7351e031b4b4.jpeg',
    description_th: 'เสื้อทวีดเนื้อละเอียดแต่งกระดุมมุก จับคู่ลงตัวกับผ้าไหมไทย',
    description_en: 'Fine tweed texture with pearl buttons, perfectly paired with Thai silk skirts.'
  },
  {
    id: '4',
    name_th: 'ชุดเซ็ตมัดหมี่น้ำเงินเข้ม พรีเมียม',
    name_en: 'Deep Blue Mudmee Premium Set',
    price: 18500,
    image: 'https://instasize.com/api/image/2916d5a9dbc7e407c71fabe8d28ad6ec5d9540188c929f872db0611ad087332e.jpeg',
    description_th: 'คอลเลคชั่นพิเศษ งานทอมือระดับมาสเตอร์พีซ',
    description_en: 'Special collection featuring masterpiece handwoven craftsmanship.'
  }
];
