import { Icon } from '@/shared/ui/Icon';
import { Link } from 'react-router';

const FOOTER_LINKS = [
  {
    title: 'Главная',
    links: [
      { name: 'Аренда машин', path: '/catalog' },
      { name: 'Леворульные машины', path: '/' },
      { name: 'Праворульные машины', path: '/' },
      { name: 'Автомат', path: '/' },
      { name: 'Механика', path: '/' },
    ],
  },
  {
    title: 'Связаться с нами',
    links: [
      { name: 'Поддержка клиентов', path: '/' },
      { name: 'Написать нам на почту', path: '/' },
      { name: 'Обратная связь', path: '/' },
      { name: 'Контакты', path: '/' },
    ],
  },
  {
    title: 'Аренда машин любого класса',
  },
];

export function Footer() {
  return (
    <footer className="mt-10 mb-16 w-full rounded-3xl bg-light-primary px-10 py-6">
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-4 lg:gap-8">
        <div>
          <Link className="flex items-center gap-1" to="/catalog">
            <Icon name="header" />
            <span className="text-[16px] leading-6 font-extrabold uppercase">Leasing</span>
          </Link>
          <p className="mt-2 text-[18px] leading-6.5 text-[#1E3A8A]">Аренда машин</p>
        </div>

        {FOOTER_LINKS.map((column) => (
          <div key={column.title}>
            <p className="mb-3 text-[18px] leading-6.5 text-[#1E3A8A]">{column.title}</p>
            {column.links && (
              <ul className="mt-6 flex flex-col gap-2 text-[14px]">
                {column.links.map((link) => (
                  <li key={link.name} className="text-[14px] leading-5.5 text-[#1E3A8A]">
                    <Link to={link.path}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <div className="mt-12.25">
        <div className="flex flex-col gap-4 text-[14px] leading-5.5 text-[#1E3A8A] opacity-60 lg:flex-row lg:items-center lg:gap-22">
          <span>Политика конфиденциальности</span>
          <span>Пользовательское соглашение</span>
        </div>
      </div>
    </footer>
  );
}
