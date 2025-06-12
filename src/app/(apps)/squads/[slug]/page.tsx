import React from 'react';

import { SquadDetail } from '@/features/squad/squad-detail';

const page: React.FC<{ params: { slug: string } }> = ({ params }) => {
  return (
    <SquadDetail slug={params.slug} />
  )
}

export default page