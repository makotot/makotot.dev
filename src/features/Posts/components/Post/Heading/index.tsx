import { PropsWithChildren } from 'react';
import styles from './index.module.css';

export function Heading(props: PropsWithChildren) {
  return <h1 className={styles.root}>{props.children}</h1>;
}
