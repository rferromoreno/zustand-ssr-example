import Details from './details'
// import { refreshLayout } from '@/utils/refreshLayout';
import { Suspense } from 'react'

export const dynamic = "force-dynamic";

export default function MyAccountPage() {

  return (
    <Suspense>
      <Details />
    </Suspense>
  );
}
