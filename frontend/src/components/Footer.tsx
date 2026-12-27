import React from 'react';
import { tr } from '../data/locales';
import { Lang, VIEW_PATHS, ViewName } from '../data/platformData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Lang;
  onChangeView: (view: ViewName) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onChangeView }) => {
  const links: { key: ViewName; label: string }[] = [
    { key: 'overview', label: tr(lang, 'ภาพรวม', 'Overview') },
    { key: 'about', label: tr(lang, 'เกี่ยวกับเรา', 'About') },
    { key: 'gateway', label: 'Gateway' },
    { key: 'centssh', label: 'CentSSH' },
    { key: 'appliance', label: 'Appliance' },
    { key: 'docs', label: 'Docs & API' },
    { key: 'support', label: tr(lang, 'ช่วยเหลือ', 'Support') },
  ];

  const handleClick = (e: React.MouseEvent, target: ViewName) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onChangeView(target);
  };

  return (
    <footer className="hairline-t bg-[var(--bg-base)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-subtle)]">
        <div className="flex items-center gap-3">
          <BrandLogo variant="footer" />
          <span className="font-semibold text-[var(--text-main)] tracking-wider">CENT ACCESS</span>
          <span className="opacity-40">&bull;</span>
          <span>&copy; 2026 Smart Environment Platform</span>
        </div>
        <div className="flex flex-wrap items-center gap-6 font-medium">
          {links.map((link) => (
            <a
              key={link.key}
              href={VIEW_PATHS[link.key]}
              onClick={(e) => handleClick(e, link.key)}
              className="hover:text-sky-500 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
