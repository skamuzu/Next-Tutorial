import React from "react";

const Docs = ({ params }: { params: { slug: string[] } }) => {
  const { slug } = params;
  if (slug?.length === 2) {
    return <h1>Docs</h1>;
  }
  return <div>Docs</div>;
};

export default Docs;
