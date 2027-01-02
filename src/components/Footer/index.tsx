import { SiBluesky, SiGithub, SiZenn, SiX } from 'react-icons/si';
import { SocialLink } from '@/src/components/SocialLink';
import styles from './index.module.css';

export function Footer() {
  return (
    <footer className={styles.root}>
      <div className={styles.list}>
        <SocialLink
          href="https://github.com/makotot/makotot.dev"
          label="GitHub"
          icon={<SiGithub size={20} aria-hidden />}
        />
        <SocialLink
          href="https://bsky.app/profile/makotottn.bsky.social"
          label="BlueSky"
          icon={<SiBluesky size={20} aria-hidden />}
        />
        <SocialLink
          href="https://x.com/makototdev"
          label="X"
          icon={<SiX size={20} aria-hidden />}
        />
        <SocialLink
          href="https://zenn.dev/makotot"
          label="Zenn"
          icon={<SiZenn size={20} aria-hidden />}
        />
      </div>
    </footer>
  );
}
