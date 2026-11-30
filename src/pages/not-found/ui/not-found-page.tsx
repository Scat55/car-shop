import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/Icon';
import { useNavigate } from 'react-router';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <div className="flex items-center">
        <span className="text-[96px] leading-24 font-extrabold lg:text-[164px] lg:leading-41">
          4
        </span>
        <Icon name="mascot" />
        <span className="text-[96px] leading-24 font-extrabold lg:text-[164px] lg:leading-41">
          4
        </span>
      </div>
      <h1 className="text-center text-[24px] leading-8 font-bold lg:text-[32px] lg:leading-12">
        Ой, страница потерялась в продакшене...
      </h1>
      <p className="mt-2 text-center text-[16px] leading-6 lg:max-w-163.5 lg:text-[18px] lg:leading-8">
        Страница не найдена: возможно, её удалили во время очередного
        мерж-реквеста или этот эндпоинт пока находится в стадии разработки.
      </p>

      <Button className="mt-6" onClick={() => navigate('/catalog')}>
        Перейти на главную
      </Button>
    </div>
  );
}
