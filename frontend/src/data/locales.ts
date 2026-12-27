import { DtLayerKey, GatewayVersionKey, Lang, ScenarioKey } from './platformData';

export function tr(lang: Lang, th: string, en: string): string {
  return lang === 'th' ? th : en;
}

export const localizedScenarios: Record<
  Lang,
  Record<
    ScenarioKey,
    {
      label: string;
      title: string;
      subtitle: string;
      detail: string;
      bullets: string[];
    }
  >
> = {
  th: {
    office: {
      label: 'สำนักงาน',
      title: 'Corporate Office & Workspace',
      subtitle: 'บริหารโซนพื้นที่ทำงาน ห้องประชุม และบันทึกเวลาเข้างานอัตโนมัติ',
      detail:
        'เชื่อมจุดคัดกรองใบหน้า Speed Gate และตู้ลงทะเบียน Visitor QR เข้ากับฐานข้อมูลพนักงาน พร้อมรองรับ Google & Microsoft SSO สำหรับฝ่ายบุคคลและผู้ดูแลอาคาร',
      bullets: [
        'คัดกรองใบหน้าและ Speed Gate ความเร็วสูง 0.3 วินาที',
        'ออกบัตร QR Pass ชั่วคราวสำหรับผู้มาติดต่อล่วงหน้า',
        'ส่งออกรายงานบันทึกเวลาเข้า-ออกตรงเข้าสู่ระบบ HRIS',
      ],
    },
    building: {
      label: 'อาคารสูง',
      title: 'High-Rise Building & Smart Tower',
      subtitle: 'ควบคุมลิฟต์อัจฉริยะ โซนผู้เช่าหลายองค์กร และลานจอดรถ LPR',
      detail:
        'บริหารสิทธิ์แยกตามบริษัทผู้เช่าด้วยโครงสร้าง Multi-Tenant ควบคุมการกดชั้นลิฟต์อัตโนมัติ และเชื่อมกล้องอ่านป้ายทะเบียน (LPR) เพื่อตรวจสอบโควตาที่จอดรถแบบ Real-time',
      bullets: [
        'แยกพื้นที่และสิทธิ์ผู้เช่าแต่ละองค์กรอย่างอิสระ',
        'เชื่อมกล้อง LPR และไม้กั้นอัตโนมัติพร้อมนับรถแยกโซน',
        'ตรวจวัดเซ็นเซอร์สภาพแวดล้อมและสถานะอุปกรณ์ตลอด 24 ชม.',
      ],
    },
    factory: {
      label: 'โรงงาน',
      title: 'Industrial Factory & Warehouse',
      subtitle: 'รองรับพนักงานกะจำนวนมาก จุดคัดกรองรถขนส่ง และเซ็นเซอร์ความปลอดภัย',
      detail:
        'ออกแบบเพื่อรองรับพนักงานระดับ 30,000+ รายในไซต์เดียว ทำงานร่วมกับ On-Premise Gateway บน Windows Server 2025 พร้อม Offline Failover เมื่ออินเทอร์เน็ตขัดข้อง',
      bullets: [
        'รองรับเครื่องสแกนและอุปกรณ์นับร้อยพร้อมกันในเครือข่าย LAN',
        'บันทึกทะเบียนรถขนส่งเข้า-ออกคลังสินค้าอัตโนมัติ',
        'Offline Event Buffer ป้องกันข้อมูลสูญหายเมื่อเครือข่ายหลุด',
      ],
    },
  },
  en: {
    office: {
      label: 'Office',
      title: 'Corporate Office & Workspace',
      subtitle: 'Manage workspace zones, meeting rooms, and automated attendance logs',
      detail:
        'Connect facial recognition speed gates and Visitor QR kiosks to your employee directory, with Google & Microsoft SSO for HR and facility teams.',
      bullets: [
        'High-speed 0.3s facial recognition and speed gate access',
        'Pre-issued temporary QR passes for scheduled visitors',
        'Direct attendance report export into HRIS platforms',
      ],
    },
    building: {
      label: 'High-Rise',
      title: 'High-Rise Building & Smart Tower',
      subtitle: 'Control smart elevators, multi-tenant floors, and LPR parking gates',
      detail:
        'Isolate access permissions per tenant organization with Multi-Tenant RBAC, automate elevator floor dispatch, and track parking quotas in real time.',
      bullets: [
        'Strict multi-tenant isolation across floors and organizations',
        'Automated LPR barrier control with real-time zone counting',
        '24/7 environmental sensor and device health monitoring',
      ],
    },
    factory: {
      label: 'Factory',
      title: 'Industrial Factory & Warehouse',
      subtitle: 'Built for 30,000+ shift workers, logistics gates, and safety sensors',
      detail:
        'Engineered for large-scale sites with On-Premise Gateway on Windows Server 2025 or Linux and automatic offline failover when internet drops.',
      bullets: [
        'Handles hundreds of concurrent LAN terminals and controllers',
        'Automated LPR logging for inbound and outbound cargo trucks',
        '50,000-event offline buffer prevents data loss during outages',
      ],
    },
  },
};

export const localizedDtLayers: Record<
  Lang,
  Record<
    DtLayerKey,
    {
      label: string;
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
  >
> = {
  th: {
    overview: {
      label: 'โครงสร้าง 3D',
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
      label: 'Access & ประตู',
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
      label: 'CCTV & LPR',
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
      label: 'IoT & พลังงาน',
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
  },
  en: {
    overview: {
      label: '3D Structure',
      title: 'Interactive 3D Building Twin',
      desc: 'Orbit, zoom, and inspect every floor with live device telemetry mapped onto your real floorplan.',
      s1l: 'ACTIVE ZONES',
      s1v: '12 Floors',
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
      label: 'Access & Doors',
      title: 'Real-time Door & Occupancy Mapping',
      desc: 'Visualize entry points, facial terminals, and live zone occupancy across your facility.',
      s1l: 'ONLINE DOORS',
      s1v: '48 / 48',
      s2l: 'OCCUPANCY NOW',
      s2v: '642 People',
      s3l: 'ACTIVE VMS QR',
      s3v: '19 Passes',
      pins: [
        { top: '62%', left: '39%', label: 'Main Entrance • 14 ms' },
        { top: '44%', left: '53%', label: 'Floor 4 Office • 84 People' },
      ],
    },
    cctv: {
      label: 'CCTV & LPR',
      title: 'Camera Coverage & LPR Vehicle Flow',
      desc: 'Inspect CCTV camera angles, LPR barrier gates, and parking availability per level.',
      s1l: 'CAMERAS / LPR',
      s1v: '36 Feeds',
      s2l: 'PARKING AVAIL',
      s2v: '114 Slots',
      s3l: 'STREAM PROTOCOL',
      s3v: 'ONVIF / RTSP',
      pins: [
        { top: '68%', left: '44%', label: 'LPR Gate P1 • Online' },
        { top: '30%', left: '52%', label: 'Rooftop Dome • Live' },
      ],
    },
    iot: {
      label: 'IoT & Energy',
      title: 'Environment & Smart Energy Telemetry',
      desc: 'Monitor temperature, PM2.5 air quality, and power load per building zone via MQTT Gateway.',
      s1l: 'AVG TEMP / PM2.5',
      s1v: '23.4°C / 14',
      s2l: 'POWER LOAD',
      s2v: '184 kW',
      s3l: 'IOT SENSORS',
      s3v: '92 Nodes',
      pins: [
        { top: '48%', left: '49%', label: 'Atrium Air • PM2.5: 12' },
        { top: '60%', left: '58%', label: 'MDB Meter • 184 kW' },
      ],
    },
  },
};

export const localizedGatewayNotes: Record<Lang, Record<GatewayVersionKey, string[]>> = {
  th: {
    latest: [
      'รองรับ Windows Server 2025 Standard และ Apple Silicon (arm64) อย่างเป็นทางการ',
      'รองรับ TLS 1.3 Mutual Auth และ Offline Event Buffer สูงสุด 50,000 รายการ',
      'ปรับปรุง LPR / Face Terminal Auto-Reconnect ให้เร็วขึ้น 40%',
    ],
    '2.0': [
      'สถาปัตยกรรม Multi-Tenant MQTT Gateway v2 เต็มรูปแบบ',
      'รองรับกล้อง LPR และเครื่องสแกนใบหน้าผ่าน ONVIF / TCP Driver',
      'เพิ่มระบบ Auto-Backup ไฟล์ config.yaml ในเครื่องไซต์งาน',
    ],
    '1.0': [
      'เวอร์ชันเริ่มต้นสำหรับไซต์งานที่ใช้ Protocol รุ่นเก่า (Legacy Access Control)',
      'รองรับการซิงก์ Event พื้นฐานและ Local SQLite Buffer',
    ],
  },
  en: {
    latest: [
      'Official support for Windows Server 2025 Standard & Apple Silicon (arm64)',
      'TLS 1.3 Mutual Auth with 50,000-event offline buffer',
      '40% faster LPR & Face Terminal auto-reconnect on LAN',
    ],
    '2.0': [
      'Full Multi-Tenant MQTT Gateway v2 architecture',
      'Supports LPR cameras and facial terminals via ONVIF / TCP drivers',
      'Added automatic local backup for config.yaml',
    ],
    '1.0': [
      'Initial release for sites running legacy access control protocols',
      'Basic event syncing with local SQLite buffer',
    ],
  },
};

export const localizedFaqs: Record<Lang, { q: string; a: string }[]> = {
  th: [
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
  ],
  en: [
    {
      q: 'Does CENT ACCESS support full On-Premise deployment?',
      a: 'Yes. It runs on Windows Server 2025 Standard and Linux, keeping all personnel profiles and access logs inside your own PostgreSQL database.',
    },
    {
      q: 'Will doors still unlock if the site internet connection drops?',
      a: 'Yes. CENT Edge Gateway maintains an offline credential cache and 50,000-event buffer on your local LAN, syncing automatically once connectivity returns.',
    },
    {
      q: 'Can we integrate employee data with our existing HRIS or ERP?',
      a: 'Yes. CENT ACCESS provides OpenAPI 3.1 and HMAC-signed Webhooks for syncing employees, shifts, and attendance logs, backed by our engineering team.',
    },
    {
      q: 'Which facial recognition terminals and LPR cameras are supported?',
      a: 'CENT Edge Gateway is hardware-agnostic, supporting leading facial terminals, speed gates, LPR cameras, and IoT sensors over standard MQTT and ONVIF/RTSP protocols.',
    },
  ],
};
