import { Auth } from './auth';
import { Icon } from '@/shared/ui/Icon';
import { formatPhone } from '@/shared/lib';
import PhoneStep from './phone-step';
import { useState } from 'react';
import CodeStep from './code-step';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';

export function AuthPage() {
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const { t } = useTranslation();
  const navigate = useNavigate();

  const backStep = () => {
    if (step === 'code') {
      setStep('phone');
    } else {
      navigate('..', { relative: 'path' });
    }
  };

  const onContinue = () => {
    setStep('code');
  };

  return (
    <div className="flex items-center justify-center">
      <Auth>
        <Auth.Header onBack={backStep}>
          <div className="flex items-center gap-1">
            <Icon name="header" />
            <span className="text-[16px] leading-6 font-extrabold uppercase">{t('brand')}</span>
          </div>
        </Auth.Header>
        <AuthSteps step={step} onContinue={onContinue} />
      </Auth>
    </div>
  );
}

function AuthSteps({ step, onContinue }: { step: 'phone' | 'code'; onContinue: () => void }) {
  const [phone, setPhone] = useState('');
  if (step === 'phone') {
    return <PhoneStep phone={phone} setPhone={setPhone} onContinue={onContinue} mask={formatPhone} />;
  }
  return <CodeStep phone={phone} />;
}
