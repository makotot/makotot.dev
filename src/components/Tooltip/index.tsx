'use client';
import {
  Tooltip as AriaTooltip,
  TooltipTrigger,
  OverlayArrow,
} from 'react-aria-components';
import styles from './index.module.css';

type Props = {
  content: React.ReactNode;
  children: React.ReactNode;
};

export function Tooltip({ content, children }: Props) {
  return (
    <TooltipTrigger>
      {children}
      <AriaTooltip className={styles.root} offset={6}>
        <OverlayArrow className={styles.arrow}>
          <svg width={8} height={8} viewBox="0 0 8 8">
            <path d="M0 0 L4 4 L8 0" />
          </svg>
        </OverlayArrow>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}
