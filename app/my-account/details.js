'use client';
import { useShallow } from 'zustand/shallow';
import { useAccountStore } from '@/providers/account-store-provider';
import styles from '../page.module.css';

const Details = () => {
  const { username, credits } = useAccountStore(useShallow((state) => state.account ?? {}));

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        Username: {username}
        <hr/>
        Credits: {credits}
      </main>
    </div>
  );
};

export default Details;
