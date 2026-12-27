export type ViewName = 'overview' | 'about' | 'gateway' | 'appliance' | 'docs' | 'support' | 'login' | 'register' | 'admin';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  organization: string;
  role: string;
  status: 'active' | 'pending' | 'suspended';
  created_at: string;
}

export const VIEW_PATHS: Record<ViewName, string> = {
  overview: '/',
  about: '/about',
  gateway: '/gateway',
  appliance: '/appliance',
  docs: '/docs',
  support: '/support',
  login: '/login',
  register: '/register',
  admin: '/admin',
};

export const VIEW_META: Record<ViewName, { title: string; description: string }> = {
  overview: {
    title: 'CENT ACCESS — แพลตฟอร์ม Smart Environment, Access Control & 3D Digital Twin',
    description:
      'CENT ACCESS แพลตฟอร์มกลางที่ผสาน Access Control, กล้อง CCTV, ระบบ LPR และเครือข่าย IoT เข้าด้วยกัน พร้อม 3D Digital Twin สำหรับอาคาร สำนักงาน และโรงงาน',
  },
  about: {
    title: 'รู้จัก CENT ACCESS — สถาปัตยกรรมระบบ Multi-Tenant & Hardware-Agnostic',
    description:
      'ทำความรู้จักโครงสร้าง CENT ACCESS ตั้งแต่ Edge Hardware, CENT Edge Gateway (Offline-First), โครงสร้างสิทธิ์ 5 ระดับ จนถึงการติดตั้ง On-Premise และ Cloud',
  },
  gateway: {
    title: 'ดาวน์โหลด CENT Edge Gateway — Windows, Linux, macOS | CENT ACCESS',
    description:
      'ดาวน์โหลด CENT Edge MQTT Gateway แยกตามระบบปฏิบัติการ (Windows, Linux, macOS) และเวอร์ชัน (Latest v2.4.2, v2.0, v1.0) ผ่าน Cloudflare R2',
  },
  appliance: {
    title: 'CENT ACCESS Appliance (Coming Soon) — On-Premise Server | CENT ACCESS',
    description:
      'แพ็กเกจ CENT ACCESS Appliance แบบ On-Premise All-in-One สำหรับองค์กร (OVA Virtual Appliance & Windows Server 2025) — เร็วๆ นี้',
  },
  docs: {
    title: 'API, SDK & คู่มือติดตั้ง — เอกสารสำหรับนักพัฒนา | CENT ACCESS',
    description:
      'รวมสเปก OpenAPI 3.1, Developer SDK (Go / TypeScript / Python), คู่มือติดตั้ง Windows Server 2025, Face Terminal, 3D Digital Twin และ CLI Tools',
  },
  support: {
    title: 'ช่วยเหลือ & Technical Support — FAQ และติดต่อทีมวิศวกร | CENT ACCESS',
    description:
      'คำถามที่พบบ่อยเกี่ยวกับการติดตั้ง CENT Edge Gateway, การเชื่อมต่อเครื่องสแกนใบหน้า/LPR, API Integration และช่องทางติดต่อทีมซัพพอร์ต',
  },
  login: {
    title: 'เข้าสู่ระบบสมาชิก — CENT ACCESS Developer & Partner Portal',
    description:
      'เข้าสู่ระบบสมาชิก CENT ACCESS เพื่อดาวน์โหลด OpenAPI 3.1, SDK, คู่มือติดตั้ง และจัดการสิทธิ์การเชื่อมต่อ',
  },
  register: {
    title: 'สมัครสมาชิก — CENT ACCESS Developer & Partner Portal',
    description:
      'สมัครสมาชิก CENT ACCESS ฟรี เพื่อเข้าถึงเอกสาร API, SDK, คู่มือ 3D Digital Twin และเครื่องมือสำหรับนักพัฒนา',
  },
  admin: {
    title: 'Admin Console — จัดการสมาชิกและคำขอ | CENT ACCESS',
    description: 'ศูนย์จัดการบัญชีสมาชิก, อนุมัติผู้ใช้งาน, ติดตามนัดชมระบบ, ซัพพอร์ต และสถิติดาวน์โหลด',
  },
};

export function viewFromPath(pathname: string): ViewName {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about') return 'about';
  if (clean === '/gateway' || clean === '/downloads') return 'gateway';
  if (clean === '/appliance') return 'appliance';
  if (clean === '/docs') return 'docs';
  if (clean === '/support') return 'support';
  if (clean === '/login') return 'login';
  if (clean === '/register') return 'register';
  if (clean === '/admin') return 'admin';
  return 'overview';
}
export type Lang = 'th' | 'en';
export type ScenarioKey = 'office' | 'building' | 'factory';
export type DtLayerKey = 'overview' | 'access' | 'cctv' | 'iot';
export type InstallTabKey = 'windows' | 'linux' | 'macos';
export type GatewayVersionKey = 'latest' | '2.0' | '1.0';
export type ResourceCategory = 'all' | 'api' | 'manual' | 'tools';

export interface ScenarioData {
  key: ScenarioKey;
  label: string;
  title: string;
  subtitle: string;
  detail: string;
  metrics: [string, string, string];
  bullets: string[];
}

export interface TierData {
  id: string;
  label: string;
  title: string;
  audience: string;
  scope: string;
  desc: string;
  caps: string[];
}

export interface ResourceItem {
  id: string;
  category: 'gateway' | 'api' | 'manual' | 'tools';
  title: string;
  version: string;
  date: string;
  size: string;
  format: string;
  os: string[];
  sha256: string;
  desc: string;
  filename: string;
  sampleContent: string;
  changelog: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface DtLayerData {
  key: DtLayerKey;
  label: string;
  badge: string;
  title: string;
  desc: string;
  s1l: string;
  s1v: string;
  s2l: string;
  s2v: string;
  s3l: string;
  s3v: string;
  pins: { top: string; left: string; label: string }[];
}

export interface SystemScreen {
  tab: string;
  tabEn: string;
  badge: string;
  url: string;
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  highlights: string[];
  highlightsEn: string[];
  img: string;
}

export const IMAGES = {
  heroWave: '/images/hero/digital-twin-city.jpg',
  heroCityDay: '/images/hero/digital-twin-city-day.jpg',
  digitalTwin: '/images/showcase/digital-twin-3d.jpg',
  enterpriseBuilding: '/images/showcase/enterprise-building.jpg',
  biometricHardware: '/images/showcase/biometric-hardware.jpg',
};

export const i18n: Record<Lang, Record<string, string>> = {
  th: {
    nav_overview: 'ภาพรวม',
    nav_about: 'เกี่ยวกับเรา',
    nav_downloads: 'ดาวน์โหลด',
    nav_support: 'ช่วยเหลือ',
    btn_demo: 'นัดชมระบบ',
    hero_pill: 'CENT Edge Gateway v2.4 และคู่มือติดตั้งพร้อมดาวน์โหลดแล้ว',
    hero_h1_top: 'ยกระดับทุกพื้นที่',
    hero_h1_mid: 'สู่มาตรฐาน',
    hero_desc:
      'แพลตฟอร์มกลางที่ผสาน Access Control, CCTV และเครือข่าย IoT เข้าด้วยกัน เพื่อเปลี่ยนอาคาร สำนักงาน และโรงงานให้เป็นพื้นที่อัจฉริยะที่มอนิเตอร์และบริหารจัดการได้ครบในที่เดียว',
    hero_cta_dl: 'ศูนย์ดาวน์โหลดระบบ',
    hero_cta_about: 'รู้จัก CENT ACCESS',
    why_h2_1: 'แกนกลางเดียว',
  },
  en: {
    nav_overview: 'Overview',
    nav_about: 'About',
    nav_downloads: 'Downloads',
    nav_support: 'Support',
    btn_demo: 'Request Demo',
    hero_pill: 'CENT Edge Gateway v2.4.2 & latest documentation are available',
    hero_h1_top: 'Elevate Every Building',
    hero_h1_mid: 'Into a Living',
    hero_desc:
      'One central platform connecting Access Control, CCTV, and IoT networks—transforming buildings and campuses into a unified, responsive Smart Environment.',
    hero_cta_dl: 'Download Center',
    hero_cta_about: 'About CENT ACCESS',
    why_h2_1: 'One Core,',
  },
};

export const scenarios: Record<ScenarioKey, ScenarioData> = {
  office: {
    key: 'office',
    label: 'สำนักงาน',
    title: 'Corporate Office & Workspace',
    subtitle: 'บริหารโซนพื้นที่ทำงาน ห้องประชุม และบันทึกเวลาเข้างานอัตโนมัติ',
    detail:
      'เชื่อมจุดคัดกรองใบหน้า Speed Gate และตู้ลงทะเบียน Visitor QR เข้ากับฐานข้อมูลพนักงาน พร้อมรองรับ Google & Microsoft SSO สำหรับฝ่ายบุคคลและผู้ดูแลอาคาร',
    metrics: ['42', '1,284', '99.9%'],
    bullets: [
      'คัดกรองใบหน้าและ Speed Gate ความเร็วสูง 0.3 วินาที',
      'ออกบัตร QR Pass ชั่วคราวสำหรับผู้มาติดต่อล่วงหน้า',
      'ส่งออกรายงานบันทึกเวลาเข้า-ออกตรงเข้าสู่ระบบ HRIS',
    ],
  },
  building: {
    key: 'building',
    label: 'อาคารสูง',
    title: 'High-Rise Building & Smart Tower',
    subtitle: 'ควบคุมลิฟต์อัจฉริยะ โซนผู้เช่าหลายองค์กร และลานจอดรถ LPR',
    detail:
      'บริหารสิทธิ์แยกตามบริษัทผู้เช่าด้วยโครงสร้าง Multi-Tenant ควบคุมการกดชั้นลิฟต์อัตโนมัติ และเชื่อมกล้องอ่านป้ายทะเบียน (LPR) เพื่อตรวจสอบโควตาที่จอดรถแบบ Real-time',
    metrics: ['168', '8,940', '99.98%'],
    bullets: [
      'แยกพื้นที่และสิทธิ์ผู้เช่าแต่ละองค์กรอย่างอิสระ',
      'เชื่อมกล้อง LPR และไม้กั้นอัตโนมัติพร้อมนับรถแยกโซน',
      'ตรวจวัดเซ็นเซอร์สภาพแวดล้อมและสถานะอุปกรณ์ตลอด 24 ชม.',
    ],
  },
  factory: {
    key: 'factory',
    label: 'โรงงาน',
    title: 'Industrial Factory & Warehouse',
    subtitle: 'รองรับพนักงานกะจำนวนมาก จุดคัดกรองรถขนส่ง และเซ็นเซอร์ความปลอดภัย',
    detail:
      'ออกแบบเพื่อรองรับพนักงานระดับ 30,000+ รายในไซต์เดียว ทำงานร่วมกับ On-Premise Gateway บน Windows Server 2025 พร้อม Offline Failover เมื่ออินเทอร์เน็ตขัดข้อง',
    metrics: ['245', '28,410', '99.95%'],
    bullets: [
      'รองรับเครื่องสแกนและอุปกรณ์นับร้อยพร้อมกันในเครือข่าย LAN',
      'บันทึกทะเบียนรถขนส่งเข้า-ออกคลังสินค้าอัตโนมัติ',
      'Offline Event Buffer ป้องกันข้อมูลสูญหายเมื่อเครือข่ายหลุด',
    ],
  },
};

export const tiers: TierData[] = [
  {
    id: 'owner',
    label: 'Owner',
    title: 'Owner (Platform Super Admin)',
    audience: 'สำหรับผู้ให้บริการแพลตฟอร์ม / ทีมดูแลระบบกลาง',
    scope: 'scope: global.*',
    desc: 'บริหาร Cluster, License, Global Gateway Policies และสร้างบัญชี Provider/Corporate ได้ทั้งหมดจากศูนย์กลาง',
    caps: [
      'จัดการ License, โควตาอุปกรณ์ และ Feature Flags ทั้งระบบ',
      'กำหนด Global Security, Audit Log และ SSO Policy',
      'สร้างและกำกับดูแลบัญชี Provider / Corporate ระดับองค์กร',
      'มอนิเตอร์สุขภาพ Cluster และ Gateway ทุก Tenant แบบ Real-time',
    ],
  },
  {
    id: 'provider',
    label: 'Provider',
    title: 'Provider / Corporate',
    audience: 'สำหรับบริษัทแม่ / กลุ่มธุรกิจที่มีหลายสาขาหรือหลายอาคาร',
    scope: 'scope: corporate.*',
    desc: 'ดูแลหลายสาขาหรือองค์กรลูก พร้อมแดชบอร์ดภาพรวมผู้บริหารและเชื่อม API กลางเข้า ERP/HRIS บริษัทแม่',
    caps: [
      'ดูรายงานการเข้า-ออกและสถานะความพร้อมรวมทุกอาคาร',
      'ตั้งค่า Custom Branding, โดเมน และนโยบายกลางขององค์กร',
      'เชื่อมต่อ HRIS / ERP กลางผ่าน OpenAPI 3.1 และ Webhooks',
      'โอนย้ายหรือซิงก์สิทธิ์พนักงานข้ามสาขาได้อัตโนมัติ',
    ],
  },
  {
    id: 'partner',
    label: 'Partner',
    title: 'Partner (SI / Dealer)',
    audience: 'สำหรับ System Integrator และผู้รับเหมาติดตั้งระบบ',
    scope: 'scope: partner.sites.*',
    desc: 'สำหรับตัวแทนติดตั้งและ SI เข้าถึงเครื่องมือ Provisioning, ตั้งค่า Gateway และตรวจสอบสถานะอุปกรณ์ลูกค้า',
    caps: [
      'Provisioning เครื่องสแกน, กล้อง LPR และ Edge Gateway จากระยะไกล',
      'ตรวจสอบสถานะ Online/Offline และค่า Latency แบบแยกไซต์ลูกค้า',
      'เข้าถึง Diagnostic Logs เพื่อแก้ปัญหาหน้างานได้รวดเร็ว',
      'ส่งมอบสิทธิ์ Site Owner ให้ลูกค้าเมื่อติดตั้งเสร็จสมบูรณ์',
    ],
  },
  {
    id: 'site_owner',
    label: 'Site Owner',
    title: 'Site Owner (Org Admin)',
    audience: 'สำหรับฝ่ายบุคคล (HR), ฝ่ายอาคาร และหัวหน้า รปภ. ประจำไซต์',
    scope: 'scope: site.admin.*',
    desc: 'ผู้ดูแลประจำอาคารหรือโรงงาน จัดการรายชื่อพนักงาน โซนประตู ผู้มาติดต่อ (VMS) และรายงานเวลาเข้า-ออก',
    caps: [
      'จัดการข้อมูลบุคคล แผนก และตารางสิทธิ์เข้า-ออกรายโซน/เวลา',
      'อนุมัติคำขอ Visitor QR Pass และทะเบียนรถ LPR Whitelist',
      'ดู 3D Digital Twin, ผังอุปกรณ์ และกล้อง CCTV ประจำไซต์',
      'ส่งออกรายงานบันทึกเวลาเข้า-ออกงานเข้าสู่ระบบเงินเดือน',
    ],
  },
  {
    id: 'site_user',
    label: 'Site User',
    title: 'Site User (Employee / Guard)',
    audience: 'สำหรับพนักงานทั่วไป และเจ้าหน้าที่รักษาความปลอดภัย',
    scope: 'scope: site.self',
    desc: 'พนักงานหรือเจ้าหน้าที่ รปภ. สร้าง QR เชิญผู้มาติดต่อ และดูประวัติการเข้า-ออกหรือเหตุการณ์เฉพาะส่วนของตน',
    caps: [
      'สร้างลิงก์หรือ QR Pass เชิญผู้มาติดต่อ (Visitor) ล่วงหน้า',
      'ใช้ Mobile QR Pass เปิดประตู/Speed Gate ในโซนที่ได้รับสิทธิ์',
      'ดูประวัติการสแกนเข้า-ออกและเวลาทำงานของตนเอง',
      'รับแจ้งเตือนทันทีเมื่อผู้มาติดต่อสแกนเข้าอาคาร',
    ],
  },
];

// Base URL ของ Cloudflare R2 Bucket (ปรับค่าได้ผ่าน VITE_R2_BASE_URL ใน .env)
export const R2_BASE_URL =
  import.meta.env.VITE_R2_BASE_URL || 'https://r2.centaccess.com/releases';

export interface GatewayVersionRelease {
  key: GatewayVersionKey;
  label: string;
  tag: string;
  version: string;
  date: string;
  notes: string[];
  packages: Record<
    InstallTabKey,
    {
      filename: string;
      size: string;
      format: string;
      arch: string;
      sha256: string;
      r2Url: string;
      command: string;
    }
  >;
}

export const gatewayReleases: Record<GatewayVersionKey, GatewayVersionRelease> = {
  latest: {
    key: 'latest',
    label: 'Latest (v2.4.2)',
    tag: 'LATEST',
    version: 'v2.4.2',
    date: '2026-12-10',
    notes: [
      'รองรับ Windows Server 2025 Standard และ Apple Silicon (arm64) อย่างเป็นทางการ',
      'รองรับ TLS 1.3 Mutual Auth และ Offline Event Buffer สูงสุด 50,000 รายการ',
      'ปรับปรุง LPR / Face Terminal Auto-Reconnect ให้เร็วขึ้น 40%',
    ],
    packages: {
      windows: {
        filename: 'cent-gateway-v2.4.2-win-amd64.zip',
        size: '38.4 MB',
        format: 'ZIP / EXE Service',
        arch: 'x64 (amd64)',
        sha256: '3c9b71e40a52d8f614e2c9a0b7d3e5f81a4c6b92d0e7f3a5b8c1d4e6f9a2b3c4',
        r2Url: `${R2_BASE_URL}/gateway/v2.4.2/cent-gateway-v2.4.2-win-amd64.zip`,
        command: `Invoke-WebRequest -Uri "${R2_BASE_URL}/gateway/v2.4.2/cent-gateway-v2.4.2-win-amd64.zip" -OutFile "cent-gateway.zip"\nExpand-Archive .\\cent-gateway.zip -DestinationPath C:\\CentAccess\\Gateway\nC:\\CentAccess\\Gateway\\cent-gateway.exe service install --config .\\config.yaml\nStart-Service CentAccessGateway`,
      },
      linux: {
        filename: 'cent-gateway-v2.4.2-linux-amd64.tar.gz',
        size: '29.8 MB',
        format: 'TAR.GZ (systemd)',
        arch: 'amd64 / arm64',
        sha256: '8f4e2a91c0b74d3e51a6f8209c3d4b1e7a29f0c812d4b5a6e91c0f38a7b2d41e',
        r2Url: `${R2_BASE_URL}/gateway/v2.4.2/cent-gateway-v2.4.2-linux-amd64.tar.gz`,
        command: `curl -fLO "${R2_BASE_URL}/gateway/v2.4.2/cent-gateway-v2.4.2-linux-amd64.tar.gz"\nsudo tar -xzf cent-gateway-v2.4.2-linux-amd64.tar.gz -C /usr/local/bin\nsudo systemctl enable --now cent-gateway`,
      },
      macos: {
        filename: 'cent-gateway-v2.4.2-macos-universal.pkg',
        size: '31.2 MB',
        format: 'PKG (Universal)',
        arch: 'arm64 / x86_64',
        sha256: '6d2f9a1c4e8b7035a2d1f4c9e8b3a6d5f2c0e7a9b4d1f8c3a6e5b2d9f0c1a4e7',
        r2Url: `${R2_BASE_URL}/gateway/v2.4.2/cent-gateway-v2.4.2-macos-universal.pkg`,
        command: `curl -fLO "${R2_BASE_URL}/gateway/v2.4.2/cent-gateway-v2.4.2-macos-universal.pkg"\nsudo installer -pkg cent-gateway-v2.4.2-macos-universal.pkg -target /\ncent-gateway --config ~/cent-gateway/config.yaml`,
      },
    },
  },
  '2.0': {
    key: '2.0',
    label: 'v2.0.0',
    tag: 'STABLE',
    version: 'v2.0.0',
    date: '2026-06-15',
    notes: [
      'สถาปัตยกรรม Multi-Tenant MQTT Gateway v2 เต็มรูปแบบ',
      'รองรับกล้อง LPR และเครื่องสแกนใบหน้าผ่าน ONVIF / TCP Driver',
      'เพิ่มระบบ Auto-Backup ไฟล์ config.yaml ในเครื่องไซต์งาน',
    ],
    packages: {
      windows: {
        filename: 'cent-gateway-v2.0.0-win-amd64.zip',
        size: '35.1 MB',
        format: 'ZIP / EXE Service',
        arch: 'x64 (amd64)',
        sha256: 'a2b4c6d8e0f123456789abcdef0123456789abcdef0123456789abcdef012345',
        r2Url: `${R2_BASE_URL}/gateway/v2.0.0/cent-gateway-v2.0.0-win-amd64.zip`,
        command: `Invoke-WebRequest -Uri "${R2_BASE_URL}/gateway/v2.0.0/cent-gateway-v2.0.0-win-amd64.zip" -OutFile "cent-gateway.zip"\nExpand-Archive .\\cent-gateway.zip -DestinationPath C:\\CentAccess\\Gateway\nC:\\CentAccess\\Gateway\\cent-gateway.exe service install`,
      },
      linux: {
        filename: 'cent-gateway-v2.0.0-linux-amd64.tar.gz',
        size: '27.4 MB',
        format: 'TAR.GZ (systemd)',
        arch: 'amd64 / arm64',
        sha256: 'b3c5d7e9f1a234567890bcdef1234567890abcdef1234567890abcdef123456',
        r2Url: `${R2_BASE_URL}/gateway/v2.0.0/cent-gateway-v2.0.0-linux-amd64.tar.gz`,
        command: `curl -fLO "${R2_BASE_URL}/gateway/v2.0.0/cent-gateway-v2.0.0-linux-amd64.tar.gz"\nsudo tar -xzf cent-gateway-v2.0.0-linux-amd64.tar.gz -C /usr/local/bin`,
      },
      macos: {
        filename: 'cent-gateway-v2.0.0-macos-universal.pkg',
        size: '28.9 MB',
        format: 'PKG (Universal)',
        arch: 'arm64 / x86_64',
        sha256: 'c4d6e8f0a1b234567890cdef1234567890abcdef1234567890abcdef1234567',
        r2Url: `${R2_BASE_URL}/gateway/v2.0.0/cent-gateway-v2.0.0-macos-universal.pkg`,
        command: `curl -fLO "${R2_BASE_URL}/gateway/v2.0.0/cent-gateway-v2.0.0-macos-universal.pkg"\nsudo installer -pkg cent-gateway-v2.0.0-macos-universal.pkg -target /`,
      },
    },
  },
  '1.0': {
    key: '1.0',
    label: 'v1.0.0',
    tag: 'LEGACY',
    version: 'v1.0.0',
    date: '2025-11-20',
    notes: [
      'เวอร์ชันเริ่มต้นสำหรับไซต์งานที่ใช้ Protocol รุ่นเก่า (Legacy Access Control)',
      'รองรับการซิงก์ Event พื้นฐานและ Local SQLite Buffer',
    ],
    packages: {
      windows: {
        filename: 'cent-gateway-v1.0.0-win-amd64.zip',
        size: '24.6 MB',
        format: 'ZIP / EXE',
        arch: 'x64 (amd64)',
        sha256: 'd5e7f9a1b2c345678901def1234567890abcdef1234567890abcdef12345678',
        r2Url: `${R2_BASE_URL}/gateway/v1.0.0/cent-gateway-v1.0.0-win-amd64.zip`,
        command: `Invoke-WebRequest -Uri "${R2_BASE_URL}/gateway/v1.0.0/cent-gateway-v1.0.0-win-amd64.zip" -OutFile "cent-gateway-v1.zip"\nExpand-Archive .\\cent-gateway-v1.zip -DestinationPath C:\\CentAccess\\Gateway`,
      },
      linux: {
        filename: 'cent-gateway-v1.0.0-linux-amd64.tar.gz',
        size: '19.2 MB',
        format: 'TAR.GZ',
        arch: 'amd64',
        sha256: 'e6f8a0b2c3d456789012ef1234567890abcdef1234567890abcdef123456789',
        r2Url: `${R2_BASE_URL}/gateway/v1.0.0/cent-gateway-v1.0.0-linux-amd64.tar.gz`,
        command: `curl -fLO "${R2_BASE_URL}/gateway/v1.0.0/cent-gateway-v1.0.0-linux-amd64.tar.gz"\ntar -xzf cent-gateway-v1.0.0-linux-amd64.tar.gz`,
      },
      macos: {
        filename: 'cent-gateway-v1.0.0-macos-arm64.pkg',
        size: '20.5 MB',
        format: 'PKG',
        arch: 'arm64',
        sha256: 'f7a9b1c3d4e567890123f1234567890abcdef1234567890abcdef1234567890',
        r2Url: `${R2_BASE_URL}/gateway/v1.0.0/cent-gateway-v1.0.0-macos-arm64.pkg`,
        command: `curl -fLO "${R2_BASE_URL}/gateway/v1.0.0/cent-gateway-v1.0.0-macos-arm64.pkg"`,
      },
    },
  },
};

export const resources: ResourceItem[] = [
  {
    id: 'api-openapi',
    category: 'api',
    title: 'CENT ACCESS OpenAPI 3.1 Specification & Postman',
    version: 'v2.4.0',
    date: '2026-12-04',
    size: '1.8 MB',
    format: 'JSON / YAML',
    os: ['REST API', 'Swagger'],
    sha256: 'a1d4f8c29e3b7065d2a9f4e1c8b3d7a5e2f90c1b4d8a6e3f7c2b9a5d1e4f8a2c',
    desc: 'ไฟล์สเปก OpenAPI 3.1 และ Postman Collection สำหรับเชื่อมต่อ People Management, Access Rules, VMS และ Webhooks',
    filename: 'centaccess-openapi-v2.4.0.json',
    sampleContent: JSON.stringify(
      { openapi: '3.1.0', info: { title: 'CENT ACCESS Enterprise API', version: '2.4.0' } },
      null,
      2
    ),
    changelog: ['เพิ่ม Endpoint /visitors/passes', 'รองรับ Batch Sync พนักงานด้วย Idempotency-Key'],
  },
  {
    id: 'api-sdk',
    category: 'api',
    title: 'Developer Integration Kit (Go / TS / Python)',
    version: 'v2.3.8',
    date: '2026-11-26',
    size: '12.4 MB',
    format: 'ZIP',
    os: ['Go', 'TypeScript', 'Python'],
    sha256: 'e7b2c5d8a1f4903e6b2d8a4c7f1e5b9a3d6c8f0a2e4b7d9c1f3a5e8b2d4c6f9a',
    desc: 'ตัวอย่างโค้ดยืนยัน Webhook HMAC-SHA256, MQTT Subscriber และสคริปต์ Sync รายชื่อพนักงานจาก HRIS',
    filename: 'centaccess-webhook-verify.ts',
    sampleContent: `import crypto from 'crypto';\nexport function verifyCentSignature(payload: string, sig: string, secret: string) {\n  return crypto.createHmac('sha256', secret).update(payload).digest('hex') === sig;\n}\n`,
    changelog: ['เพิ่มตัวอย่าง TypeScript SWR hooks', 'อัปเดต Go client รองรับ Context timeout'],
  },
  {
    id: 'manual-win2025',
    category: 'manual',
    title: 'คู่มือติดตั้ง On-Premise (Windows Server 2025)',
    version: 'Rev 2.4',
    date: '2026-12-08',
    size: '4.8 MB',
    format: 'PDF • TH/EN',
    os: ['IT Admin'],
    sha256: '5d8a2f4c9e1b7a3d6f0c8e2b5a9d4f7c1e3a6b8d0f2c4e6a8b1d3f5c7e9a2b4d',
    desc: 'ขั้นตอนการเตรียมเครื่องเซิร์ฟเวอร์ Windows Server 2025, PostgreSQL, Firewall Ports, SSL Certificate และ Backup Policy',
    filename: 'centaccess-win2025-setup-checklist.txt',
    sampleContent: `CENT ACCESS — Windows Server 2025 Setup Checklist (Rev 2.4)\n1. Windows Server 2025 Standard (64-bit)\n2. PostgreSQL 16+\n3. Ports 443/TCP & 8883/TCP\n`,
    changelog: ['ปรับปรุงภาพประกอบหน้าจอ Windows Server 2025', 'เพิ่มตาราง Firewall Port Matrix'],
  },
  {
    id: 'manual-face',
    category: 'manual',
    title: 'คู่มือตั้งค่าเครื่องสแกนใบหน้า (Face Terminal Setup)',
    version: 'Rev 2.2',
    date: '2026-11-30',
    size: '3.2 MB',
    format: 'PDF • TH',
    os: ['Technician'],
    sha256: '9b1e4c7a2d5f8b0e3a6c9d2f5b8e1a4c7d0f3b6e9a2c5d8f1b4e7a0c3d6f9b2e',
    desc: 'คู่มือตั้งค่า IP, ชี้ปลายทางไปยัง CENT Gateway, ปรับค่า Liveness Detection และการแก้ปัญหาหน้างาน',
    filename: 'centaccess-face-terminal-quickguide.txt',
    sampleContent: `CENT ACCESS — Face Terminal Quick Setup (Rev 2.2)\n1. Assign static IP in Access VLAN.\n2. Point MQTT Server to Local Gateway Port 8883.\n`,
    changelog: ['เพิ่มคำแนะนำ Anti-Spoofing สำหรับพื้นที่แสงจ้า'],
  },
  {
    id: 'manual-vms',
    category: 'manual',
    title: 'คู่มือผู้ดูแลไซต์งาน (Site Admin & VMS)',
    version: 'Rev 2.4',
    date: '2026-12-01',
    size: '2.6 MB',
    format: 'PDF • TH/EN',
    os: ['HR / Security'],
    sha256: '2f5a8c1e4b7d0a3c6e9f2b5d8a1c4e7f0b3d6a9c2e5f8b1d4a7c0e3f6b9d2a5c',
    desc: 'คู่มือการใช้งานประจำวันสำหรับฝ่ายบุคคลและ รปภ. วิธีเพิ่มพนักงาน จัดกลุ่มประตู และออกบัตรผู้มาติดต่อ',
    filename: 'centaccess-site-admin-summary.txt',
    sampleContent: `CENT ACCESS — Site Admin & VMS Guide (Rev 2.4)\n- People Management & CSV Import\n- Visitor QR Pass & Reports\n`,
    changelog: ['อัปเดตหน้าจอ People Management และขั้นตอน SSO'],
  },
  {
    id: 'tool-diag',
    category: 'tools',
    title: 'CENT Network & Device Discovery Utility (CLI)',
    version: 'v1.6.0',
    date: '2026-11-18',
    size: '9.1 MB',
    format: 'Binary / CLI',
    os: ['Win / Linux / Mac'],
    sha256: '7a0c3e6b9d2f5a8c1e4b7d0a3c6e9f2b5d8a1c4e7f0b3d6a9c2e5f8b1d4a7c0e',
    desc: 'เครื่องมือสแกนหาอุปกรณ์เครื่องสแกนใบหน้า กล้อง LPR และทดสอบพอร์ต MQTT/HTTPS ในเครือข่าย LAN ก่อนส่งมอบงาน',
    filename: 'cent-diag-usage.txt',
    sampleContent: `cent-diag scan --subnet 192.168.10.0/24\ncent-diag test-mqtt --broker tls://mqtt.centaccess.com:8883\n`,
    changelog: ['รองรับการสแกนอุปกรณ์ ONVIF / LPR อัตโนมัติ'],
  },
  {
    id: 'dt-glb-spec',
    category: 'manual',
    title: '3D Digital Twin Asset & Telemetry Spec (.GLB / WebGL)',
    version: 'Rev 1.4',
    date: '2026-12-12',
    size: '3.5 MB',
    format: 'PDF / JSON',
    os: ['3D / Architect', 'WebGL'],
    sha256: '4b8d1f3a6c9e2b5d8a1c4e7f0b3d6a9c2e5f8b1d4a7c0e3f6b9d2a5c8e1f4a7b',
    desc: 'ข้อกำหนดการจัดเตรียมโมเดลอาคาร 3 มิติ (.GLB), การตั้งชื่อ Node โซน/ประตู และการผูก MQTT Telemetry เข้ากับ CENT Digital Twin',
    filename: 'cent-digital-twin-node-schema.json',
    sampleContent: JSON.stringify(
      {
        schema: 'cent-digital-twin-v1.4',
        format: 'glb',
        node_binding: { door_prefix: 'DOOR_', sensor_prefix: 'IOT_', zone_prefix: 'ZONE_' },
        telemetry_topic: 'cent/{site_id}/digital-twin/+',
      },
      null,
      2
    ),
    changelog: ['เพิ่มมาตรฐานการตั้งชื่อ Node สำหรับผูกอุปกรณ์อัตโนมัติ', 'รองรับการบีบอัด Draco สำหรับไฟล์อาคารขนาดใหญ่'],
  },
];

export const faqs: FaqItem[] = [
  {
    q: 'CENT ACCESS รองรับการติดตั้งแบบ On-Premise ภายในองค์กรหรือไม่?',
    a: 'รองรับเต็มรูปแบบทั้งบน Windows Server 2025 Standard และ Linux (Docker) โดยข้อมูลบุคคลและประวัติการเข้า-ออกทั้งหมดจะถูกเก็บไว้ในฐานข้อมูล PostgreSQL ขององค์กรคุณเอง',
  },
  {
    q: 'หากอินเทอร์เน็ตที่ไซต์งานหลุด ระบบประตูยังเปิดใช้งานได้หรือไม่?',
    a: 'ใช้งานได้ต่อเนื่องครับ CENT Edge Gateway มีระบบ Offline Cache และ Event Buffer ที่เก็บสิทธิ์ล่าสุดไว้ในเครือข่าย LAN และจะซิงก์ประวัติขึ้นระบบกลางทันทีเมื่อเครือข่ายกลับมาปกติ',
  },
  {
    q: 'สามารถเชื่อมต่อข้อมูลพนักงานจากระบบ HRIS หรือ ERP เดิมได้ไหม?',
    a: 'ได้ครับ ระบบมี OpenAPI 3.1 และ Event Webhooks สำหรับเชื่อมต่อข้อมูลพนักงาน กะเวลา และรายงานเข้า-ออก พร้อมทีมวิศวกรช่วยวางโครงสร้างการเชื่อมต่อ',
  },
  {
    q: 'รองรับฮาร์ดแวร์เครื่องสแกนใบหน้าและกล้อง LPR ยี่ห้อใดบ้าง?',
    a: 'CENT Edge Gateway ถูกออกแบบแบบ Hardware-Agnostic รองรับเครื่องสแกนใบหน้า, Speed Gate, กล้อง LPR และเซ็นเซอร์ IoT ชั้นนำผ่านไดรเวอร์มาตรฐานและโปรโตคอล MQTT/ONVIF',
  },
];

export const dtLayers: Record<DtLayerKey, DtLayerData> = {
  overview: {
    key: 'overview',
    label: 'โครงสร้าง 3D',
    badge: 'LAYER: SPATIAL OVERVIEW • WEBGL 3D',
    title: 'Interactive 3D Building Twin',
    desc: 'หมุน ซูม และแยกดูรายชั้นได้ทันที พร้อมสถานะอุปกรณ์ทั้งหมดบนผังอาคารจริง',
    s1l: 'ACTIVE ZONES',
    s1v: '12 ชั้น',
    s2l: 'SYNC LATENCY',
    s2v: '12 ms',
    s3l: 'MODEL FORMAT',
    s3v: '.GLB / WebGL',
    pins: [
      { top: '36%', left: '46%', label: 'Lobby Speed Gate • OK' },
      { top: '54%', left: '59%', label: 'Server Room • Secured' },
    ],
  },
  access: {
    key: 'access',
    label: 'Access & ประตู',
    badge: 'LAYER: ACCESS CONTROL & VMS',
    title: 'Real-time Door & Occupancy Mapping',
    desc: 'แสดงจุดผ่านเข้า-ออก เครื่องสแกนใบหน้า และจำนวนผู้ใช้งานในแต่ละโซนแบบสด',
    s1l: 'ONLINE DOORS',
    s1v: '48 / 48',
    s2l: 'OCCUPANCY NOW',
    s2v: '642 คน',
    s3l: 'ACTIVE VMS QR',
    s3v: '19 ราย',
    pins: [
      { top: '62%', left: '39%', label: 'Main Entrance • 14 ms' },
      { top: '44%', left: '53%', label: 'Floor 4 Office • 84 คน' },
    ],
  },
  cctv: {
    key: 'cctv',
    label: 'CCTV & LPR',
    badge: 'LAYER: CCTV & LPR PARKING',
    title: 'Camera Coverage & LPR Vehicle Flow',
    desc: 'ตรวจสอบมุมกล้อง CCTV, จุดไม้กั้น LPR และปริมาณรถในลานจอดแต่ละชั้น',
    s1l: 'CAMERAS / LPR',
    s1v: '36 จุด',
    s2l: 'PARKING AVAIL',
    s2v: '114 ช่อง',
    s3l: 'STREAM PROTOCOL',
    s3v: 'ONVIF / RTSP',
    pins: [
      { top: '68%', left: '44%', label: 'LPR Gate P1 • Online' },
      { top: '30%', left: '52%', label: 'Rooftop Dome • Live' },
    ],
  },
  iot: {
    key: 'iot',
    label: 'IoT & พลังงาน',
    badge: 'LAYER: IOT SENSORS & ENERGY',
    title: 'Environment & Smart Energy Telemetry',
    desc: 'ติดตามอุณหภูมิ, ค่า PM2.5 และการใช้พลังงานแยกตามโซนอาคารผ่าน MQTT Gateway',
    s1l: 'AVG TEMP / PM2.5',
    s1v: '23.4°C / 14',
    s2l: 'POWER LOAD',
    s2v: '184 kW',
    s3l: 'IOT SENSORS',
    s3v: '92 จุด',
    pins: [
      { top: '48%', left: '49%', label: 'Atrium Air • PM2.5: 12' },
      { top: '60%', left: '58%', label: 'MDB Meter • 184 kW' },
    ],
  },
};

export const systemScreens: SystemScreen[] = [
  {
    tab: 'Home Overview',
    tabEn: 'Home Overview',
    badge: '01 / HOME OVERVIEW',
    url: 'console.centaccess.com/overview',
    title: 'หน้าภาพรวมศูนย์ควบคุม (Home Overview)',
    titleEn: 'Central Control Overview (Home Overview)',
    desc: 'รวมตัวชี้วัดหลักของทั้งองค์กรไว้ในหน้าเดียว ทั้งจำนวนบุคคลและยานพาหนะในพื้นที่ พื้นที่ที่เปิดใช้งาน สถานะอุปกรณ์ออนไลน์ พร้อมโมเดล All Spaces แบบโต้ตอบได้และ Live Operations Feed',
    descEn: 'Unified operational overview displaying people & vehicles inside, active zones, online device readiness, an interactive All Spaces stack, and real-time event feed.',
    highlights: [
      'สรุป KPI เรียลไทม์: People Inside, Vehicles, Active Spaces และ Devices Online',
      'ดูรายชื่อบุคคลและสถานะอุปกรณ์ในพื้นที่แยกตามโซนได้ทันที',
      'แจ้งเตือนสถานะ Gateway / อุปกรณ์ Online-Offline แบบ Real-time',
    ],
    highlightsEn: [
      'Real-time KPI cards: People Inside, Vehicles, Active Spaces, and Devices Online',
      'Instant breakdown of occupants and device status per space',
      'Live Gateway & hardware Online/Offline event stream',
    ],
    img: '/images/screens/01-home-overview.jpg',
  },
  {
    tab: 'All Sites Map',
    tabEn: 'All Sites Map',
    badge: '02 / MULTI-SITE MAP',
    url: 'console.centaccess.com/digital-twin/map',
    title: 'แผนที่ภาพรวมทุกไซต์งาน (Digital Twin Map)',
    titleEn: 'Multi-Site Operational Map (Digital Twin)',
    desc: 'มอนิเตอร์ทุกสาขา โรงงาน อาคารสำนักงาน และวิทยาเขตบนแผนที่เดียว พร้อมตัวกรอง Site Health (All / Healthy / Issues) และ Facility Readiness แยกตามแต่ละไซต์',
    descEn: 'Monitor every branch, factory, office, and campus on one interactive map with Site Health filters (All / Healthy / Issues) and per-site Facility Readiness.',
    highlights: [
      'ปักหมุดแสดงสถานะแต่ละไซต์งานข้ามเขตและจังหวัดในมุมมองเดียว',
      'กรองดูเฉพาะไซต์ที่ปกติ (Healthy) หรือไซต์ที่มีแจ้งเตือน (Issues)',
      'กดคลิกหมุดบนแผนที่เพื่อเจาะลึกเข้าสู่มุมมองอาคาร 3 มิติของสาขานั้น',
    ],
    highlightsEn: [
      'Geo-pinned multi-site visibility across offices, factories, and campuses',
      'One-click filtering by Healthy or Issues status',
      'Drill down from any map pin directly into the site’s 3D Digital Twin',
    ],
    img: '/images/screens/02-all-sites-map.jpg',
  },
  {
    tab: '3D Digital Twin',
    tabEn: '3D Digital Twin',
    badge: '03 / 3D BUILDING TWIN',
    url: 'console.centaccess.com/digital-twin/3d',
    title: 'มุมมองอาคาร 3 มิติ (3D Digital Twin)',
    titleEn: 'Interactive 3D Building Digital Twin',
    desc: 'แสดงผลโมเดลอาคารและสภาพแวดล้อม 3 มิติสมจริง ปักหมุดแยกตามชั้นและโซน (เช่น IT-ZONE, ห้องควบคุม) พร้อมสตรีมเหตุการณ์และจำนวนคนที่อยู่ในพื้นที่นั้นๆ ทันที',
    descEn: 'Photorealistic 3D building & campus twin with interactive floor and zone pins, scoped occupant counts, and live event alerts.',
    highlights: [
      'หมุน ซูม และสลับมุมมอง Street View รอบอาคารได้ลื่นไหล',
      'แสดงจำนวน Tracked / Inside / Scans เฉพาะพื้นที่ที่เลือกแบบ Scoped',
      'คลิกที่โซนย่อยเพื่อตรวจสอบอุปกรณ์และเหตุการณ์เฉพาะจุดทันที',
    ],
    highlightsEn: [
      'Smooth 3D orbit, zoom, and Street View inspection around the site',
      'Scoped occupancy & scan metrics (Tracked / Inside / Scans) per zone',
      'Click any sub-space pin to inspect local hardware and live logs',
    ],
    img: '/images/screens/03-3d-digital-twin.jpg',
  },
  {
    tab: 'จัดการพื้นที่',
    tabEn: 'Space Management',
    badge: '04 / SPACE MANAGEMENT',
    url: 'console.centaccess.com/spaces',
    title: 'ระบบจัดการพื้นที่และผูกอุปกรณ์ (Space Management)',
    titleEn: 'Hierarchical Space & Pin Management',
    desc: 'สร้างโครงสร้างพื้นที่แบบลำดับชั้น (Site → Building → Floor → Zone) อัปโหลดแปลน 2D หรือโมเดล 3D (.glb) แล้วลากวางหมุดอุปกรณ์ลงบนตำแหน่งจริงได้เอง',
    descEn: 'Build multi-level site hierarchies (Site → Building → Floor → Zone), upload 2D floor plans or 3D (.glb) models, and pin devices directly onto layouts.',
    highlights: [
      'สลับดูได้ทั้ง 3D View และ Floor Plan 2D ในหน้าเดียว',
      'รองรับการอัปโหลดโมเดล .glb และไฟล์แปลนอาคารขององค์กรเอง',
      'ดึงและผูกอุปกรณ์ทุกประเภท (Access, Gate, Sensor, CCTV) เข้ากับแต่ละโซน',
    ],
    highlightsEn: [
      'Toggle seamlessly between 3D View and 2D Floor Plan',
      'Upload custom .glb 3D models or 2D architectural floor plans',
      'Assign and pin Access Control, Gates, Sensors, and Cameras to exact spots',
    ],
    img: '/images/screens/04-space-management.jpg',
  },
  {
    tab: 'ทะเบียนอุปกรณ์',
    tabEn: 'Device Registry',
    badge: '05 / DEVICE MANAGEMENT',
    url: 'console.centaccess.com/devices',
    title: 'ทะเบียนอุปกรณ์รวมศูนย์ (Unified Device Management)',
    titleEn: 'Unified Hardware & IoT Device Registry',
    desc: 'รวมอุปกรณ์ทุกหมวดไว้ในหน้าเดียว ทั้ง Access Control, ไม้กั้น, เซ็นเซอร์, ระบบอัคคีภัย, กล้อง CCTV/LPR, HVAC และ Edge Gateway พร้อมติดตามสถานะการเชื่อมต่อ',
    descEn: 'Centralized registry for Access Control, Gates & Barriers, Sensors, Fire & Safety, CCTV/LPR Cameras, HVAC, and Edge Gateways with live connectivity tracking.',
    highlights: [
      'แยกหมวดหมู่อุปกรณ์และกรองตามต้นไม้โครงสร้างอาคาร (Locations Tree)',
      'แสดงข้อมูล IP / RTSP, Connectivity, State และ Last Seen ครบถ้วน',
      'รองรับการเพิ่ม แก้ไข และจัดการอุปกรณ์จำนวนมากพร้อมกัน',
    ],
    highlightsEn: [
      'Filter by hardware category or navigate via the building location tree',
      'Displays IP/RTSP endpoints, live Connectivity, State, and Last Seen time',
      'Supports bulk actions, custom table preferences, and quick provisioning',
    ],
    img: '/images/screens/05-device-registry.jpg',
  },
  {
    tab: 'สถานะบุคคลสด',
    tabEn: 'Person Live Status',
    badge: '06 / PERSON LIVE STATUS',
    url: 'console.centaccess.com/persons/live',
    title: 'ติดตามสถานะบุคคลแบบเรียลไทม์ (Person Live Status)',
    titleEn: 'Real-time Person Presence & Overstay Tracking',
    desc: 'ตรวจสอบว่าพนักงานหรือผู้มาติดต่อคนใดยังอยู่ในอาคาร ออกไปแล้ว หรืออยู่เกินเวลาที่กำหนด (Overstay > 8h) พร้อมระบุโซนและอุปกรณ์ที่พบล่าสุด',
    descEn: 'Track whether staff and visitors are currently Inside Space, Exited, or Overstay (> 8h), complete with last seen zone, device name, and timestamp.',
    highlights: [
      'แยกสถานะชัด: Inside Space, Exited และแจ้งเตือน Overstay (> 8h)',
      'กรองดูรายชื่อบุคคลตามอาคาร/ชั้น/โซนที่ต้องการได้ทันที',
      'แสดงจุดที่สแกนล่าสุด (Current/Last Space) และชื่อเครื่องที่อ่านค่าได้',
    ],
    highlightsEn: [
      'Clear status pills for Inside Space, Exited, and Overstay (> 8h) alerts',
      'Filter live headcount by building, floor, or sub-zone',
      'Shows last detected zone, device identifier, and exact timestamp',
    ],
    img: '/images/screens/06-person-live-status.jpg',
  },
  {
    tab: 'ประวัติเข้า-ออก',
    tabEn: 'Access Records',
    badge: '07 / ACCESS RECORDS',
    url: 'console.centaccess.com/records',
    title: 'บันทึกการเข้า-ออกพื้นที่ (Access Record Management)',
    titleEn: 'Visual Access Audit & Entry/Exit Logs',
    desc: 'ตรวจสอบย้อนหลังการเข้า-ออกทุกจุดด้วยการเปรียบเทียบภาพถ่ายจริงหน้าเครื่อง (Capture Image) คู่กับรูปโปรไฟล์ พร้อมระบุประเภทบุคคล (Permanent / Temporary) และผลลัพธ์',
    descEn: 'Audit every entry and exit with side-by-side Capture Image vs. Person Image verification, person type badges (Permanent / Temporary), and Success/Failed status.',
    highlights: [
      'เทียบภาพถ่ายจริงหน้ากล้องกับรูปโปรไฟล์ในฐานข้อมูลทันที',
      'แยกแท็บ Access Record, Entry/Exit Record และ Status Record ชัดเจน',
      'ค้นหา กรอง และส่งออกรายงานตรวจสอบย้อนหลังได้สะดวก',
    ],
    highlightsEn: [
      'Side-by-side live capture vs. registered profile photo comparison',
      'Dedicated tabs for Access, Entry/Exit, and Status records',
      'Fast search, filtering, and export for compliance audits',
    ],
    img: '/images/screens/07-access-records.jpg',
  },
  {
    tab: 'Enterprise Login',
    tabEn: 'Enterprise Login',
    badge: '08 / ENTERPRISE SSO',
    url: 'console.centaccess.com/login',
    title: 'หน้าเข้าสู่ระบบองค์กร (Enterprise SSO & Spatial Preview)',
    titleEn: 'Enterprise SSO Login & Spatial Governance',
    desc: 'รองรับการยืนยันตัวตนระดับองค์กรทั้ง Google Workspace, Microsoft Entra ID (SSO) และบัญชีภายใน พร้อมพรีวิว 3D Floor Plan และมาตรฐานความปลอดภัย ISO 27001',
    descEn: 'Enterprise-grade authentication supporting Google Workspace, Microsoft SSO, and local credentials alongside an interactive 3D spatial preview.',
    highlights: [
      'รองรับ Single Sign-On (Google / Microsoft) และบัญชีผู้ดูแลองค์กร',
      'รองรับระบบขอสิทธิ์เข้าใช้งาน (Request Access) และการอนุมัติสิทธิ์',
      'ออกแบบหน้าจอให้รองรับทั้งโหมดสว่าง/มืด และหลายภาษา (TH / EN)',
    ],
    highlightsEn: [
      'Supports Google & Microsoft SSO as well as local admin accounts',
      'Built-in Request Access workflow and multi-tenant role governance',
      'Full Light/Dark theme and bilingual Thai/English experience',
    ],
    img: '/images/screens/08-enterprise-login.jpg',
  },
];
