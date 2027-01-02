import Link from 'next/link';
import { dateISO8601 } from '../../formatter/dateISO8601';
import { ExternalPost } from '../../types';
import { Post } from '../../../../../.velite';
import { dateShort } from '../../formatter/dateShort';
import styles from './index.module.css';

type Props = {
  posts: (ExternalPost | Post)[];
};

export function Posts({ posts }: Props) {
  return (
    <ol>
      {posts.map((post) => (
        <li key={post.title} className={styles.item}>
          <time className={styles.time} dateTime={dateISO8601(post.date)}>
            {dateShort(post.date)}
          </time>
          <Link href={toHref(post)} className={styles.link}>
            <span>{post.title}</span>
            {'type' in post && post.type === 'zenn' ? (
              <>
                &nbsp;
                <span className={styles.external}>Zenn</span>
              </>
            ) : null}
          </Link>
        </li>
      ))}
    </ol>
  );
}

/**
 * Local post paths from Velite are relative (e.g. 'posts/foo'), so build '/posts/foo'.
 * External posts already have absolute URLs.
 */
function toHref(
  post: ExternalPost | Post,
): ExternalPost['path'] | `/posts/${string}` {
  if ('type' in post && post.type === 'zenn') {
    return post.path;
  }
  return `/posts/${post.path.replace('posts/', '')}`;
}
