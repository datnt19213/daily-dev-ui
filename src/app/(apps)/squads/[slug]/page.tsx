import React from "react";

import { SquadDetail } from "@/features/squad/squad-detail";

const page = async ({ props }: any) => {
  const params = await props.params;
  return <SquadDetail slug={params.slug} />;
};

export default page;
