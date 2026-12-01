import { useSendOtpMutation } from '@/entities/user/api';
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
  const [sendOtp, { isLoading, isError }] = useSendOtpMutation();

  const login = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await sendOtp({ phone }).unwrap();
      onContinue();
    } catch (err) {
      console.error('sendOtp failed', err);
    }
  };

  const digits = phone.replace(/\D/g, '').replace(/^7/, '');
  return (
    <form
      onSubmit={login}
      className="mx-auto mt-12 flex w-full max-w-85 flex-col gap-4"
    >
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
        type="submit"
        className="text-[14px]"
        disabled={digits.length < 10 || isLoading}
      >
        Войти
      </Button>

      {isError && (
        <span className="text-[14px] text-red-500">
          Не удалось отправить код. Попробуйте ещё раз.
        </span>
      )}
    </form>
  );
}
