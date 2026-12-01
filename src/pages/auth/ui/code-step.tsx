import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { useState } from 'react';

export default function CodeStep() {
  const [code, setCode] = useState('');

  const login = () => {
    console.log(code);
  };

  return (
    <form
      onSubmit={login}
      className="mx-auto mt-12 flex w-full max-w-85 flex-col gap-4"
    >
      <h1 className="text-center text-[24px] leading-8 font-bold">
        Проверочный код
      </h1>
      <span className="text-[16px] leading-6 text-dark">
        На указанный вами номер был отправлен проверочный код
      </span>
      <Input
        placeholder="Проверочный код"
        value={code}
        onChange={(event) => setCode(event.target.value)}
      />
      <Button type="submit" className="text-[14px]">
        Войти
      </Button>
      <Button variant="ghost" onClick={login} className="text-[14px]">
        Отправить код повторно
      </Button>

      <span className="text-[14px] leading-5.5 text-gray">
        Указанный OTP-код не является действительным и используется только в
        рамках тестового проекта. Ознакомиться с ним можно на странице с отп
        кодами.
      </span>
    </form>
  );
}
