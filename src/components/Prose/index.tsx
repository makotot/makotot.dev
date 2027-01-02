import { PropsWithChildren } from 'react';
import styles from './index.module.css';

export function Prose(props: PropsWithChildren) {
  return <article className={styles.root}>{props.children}</article>;
}
