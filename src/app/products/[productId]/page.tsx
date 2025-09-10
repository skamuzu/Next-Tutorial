export default function ProductDetail({
  params,
}: {
  params: { productId: string };
}) {
    const product = (params).productId
  return <h1>Details About Product {product}</h1>;
}
