import { Icon } from '@/shared/ui/Icon';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { SwitchLang } from '@/shared/ui/switch-lang';

const FOOTER_LINKS = [
  {
    title: 'mainPage',
    links: [
      { name: 'rentCar', path: '/catalog' },
      { name: 'leftHandDrive', path: '/' },
      { name: 'rightHandDrive', path: '/' },
      { name: 'automatic', path: '/' },
      { name: 'manual', path: '/' },
    ],
  },
  {
    title: 'contact us',
    links: [
      { name: 'customerSupport', path: '/' },
      { name: 'writeUsEmail', path: '/' },
      { name: 'feedback', path: '/' },
      { name: 'contacts', path: '/' },
    ],
  },
  {
    title: 'rentCarAllClass',
  },
];

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-10 mb-16 w-full rounded-3xl bg-light-primary px-10 py-6">
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-4 lg:gap-8">
        <div>
          <Link className="flex items-center gap-1" to="/catalog">
            <Icon name="header" />
            <span className="text-[16px] leading-6 font-extrabold uppercase">{t('brand')}</span>
          </Link>
          <p className="mt-2 text-[18px] leading-6.5 text-[#1E3A8A]">{t('footer.rentCar')}</p>
        </div>

        {FOOTER_LINKS.map((column) => (
          <div key={column.title}>
            <p className="mb-3 text-[18px] leading-6.5 text-[#1E3A8A]">{t(`footer.title.${column.title}`)}</p>
            {column.links && (
              <ul className="mt-6 flex flex-col gap-2 text-[14px]">
                {column.links.map((link) => (
                  <li key={link.name} className="text-[14px] leading-5.5 text-[#1E3A8A]">
                    <Link to={link.path}>{t(`footer.${link.name}`)}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <div className="mt-12.25">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-22">
          <div className="flex flex-col gap-4 text-[14px] leading-5.5 text-[#1E3A8A] opacity-60 lg:flex-row lg:items-center lg:gap-22">
            <span>{t('footer.privacyPolicy')}</span>
            <span>{t('footer.termsOfUse')}</span>
          </div>
          <div>
            {' '}
            <SwitchLang />
          </div>
        </div>
      </div>
    </footer>
  );
}
