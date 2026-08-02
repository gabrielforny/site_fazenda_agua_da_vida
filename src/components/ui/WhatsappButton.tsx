import { Button } from './Button';
import { WhatsappIcon } from './SocialIcons';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import { track } from '../../lib/tracking/track';
import type { CtaLocation } from '../../types/tracking';

type WhatsappButtonProps = {
  ctaLocation: CtaLocation;
  ctaText: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  fullWidth?: boolean;
  showIcon?: boolean;
  onClick?: () => void;
};

export function WhatsappButton({
  ctaLocation,
  ctaText,
  variant = 'primary',
  className,
  fullWidth,
  showIcon = true,
  onClick,
}: WhatsappButtonProps) {
  return (
    <Button
      href={buildWhatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      className={className}
      fullWidth={fullWidth}
      onClick={() => {
        track({
          event: 'whatsapp_click',
          category: 'contact',
          ctaLocation,
          ctaText,
        });
        onClick?.();
      }}
    >
      {showIcon && <WhatsappIcon size={20} />}
      <span>{ctaText}</span>
    </Button>
  );
}
