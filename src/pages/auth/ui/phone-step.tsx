import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';

export default function PhoneStep({
  phone,
  setPhone,
  mask,
  onContinue,
}: {
  phone: string;
  setPhone: (value: string) => void;
  mask: (value: string) => string;
  onContinue: () => void;
}) {
  const login = () => {
    console.log(phone.replace(/\D/g, '').replace(/^7/, '8'));
    onContinue();
  };

  const digits = phone.replace(/\D/g, '').replace(/^7/, '');
  return (
    <div className="mx-auto mt-12 flex w-full max-w-85 flex-col gap-4">
      <h1 className="text-center text-[24px] leading-8 font-bold">
        Авторизация
      </h1>
      <span className="text-[16px] leading-6 text-dark">
        Введите номер телефона для входа в свой профиль
      </span>
      <Input
        placeholder="+7"
        mask={mask}
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
      />
      <Button
        onClick={login}
        className="text-[14px]"
        disabled={digits.length < 10}
      >
        Войти
      </Button>
    </div>
  );
}
