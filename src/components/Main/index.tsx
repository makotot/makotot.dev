import { PropsWithChildren } from 'react';
import styles from './index.module.css';

export function Main(props: PropsWithChildren) {
  return <main className={styles.root}>{props.children}</main>;
}
