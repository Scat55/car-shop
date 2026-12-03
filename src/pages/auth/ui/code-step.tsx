import { useLoginUserMutation, useSendOtpMutation, setUser } from '@/entities/user';
import { useAppDispatch } from '@/shared/store';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { useState } from 'react';
import { useNavigate } from 'react-router';

export default function CodeStep({ phone }: { phone: string }) {
  const [code, setCode] = useState('');
  const [loginUser, { isError: isLoginError, error: loginError }] = useLoginUserMutation();
  const dispatch = useAppDispatch();

  const [sendOtp] = useSendOtpMutation();

  const navigate = useNavigate();

  const login = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const sessionUser = await loginUser({ code, phone }).unwrap();
      dispatch(setUser(sessionUser.user));
      localStorage.setItem('token', JSON.stringify(sessionUser.token));
      navigate('/profile', { replace: true });
    } catch (e) {
      console.warn(e);
    }
  };

  const sendCode = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    await sendOtp({ phone });
    setCode('');
  };

  return (
    <form onSubmit={(event) => login(event)} className="mx-auto mt-12 flex w-full max-w-85 flex-col gap-4">
      <h1 className="text-center text-[24px] leading-8 font-bold">Проверочный код</h1>
      <span className="text-[16px] leading-6 text-dark">На указанный вами номер был отправлен проверочный код</span>

      <Input placeholder="Проверочный код" value={code} onChange={(event) => setCode(event.target.value)} />
      <Button type="submit" className="text-[14px]" disabled={code.length < 6}>
        Войти
      </Button>

      {isLoginError && (
        <span className="text-[14px] text-red-500">
          {'data' in loginError && loginError.data && typeof loginError.data === 'object' && 'reason' in loginError.data
            ? String(loginError.data.reason)
            : 'Не удалось войти'}
        </span>
      )}

      <Button variant="ghost" onClick={sendCode} className="text-[14px]">
        Отправить код повторно
      </Button>

      <span className="text-[14px] leading-5.5 text-gray">
        Указанный OTP-код не является действительным и используется только в рамках тестового проекта. Ознакомиться с
        ним можно на{' '}
        <a className="underline" href="https://juniorsbootcamp.ru/api/v1/otps" target="_blank">
          странице с отп кодами.
        </a>
      </span>
    </form>
  );
}
