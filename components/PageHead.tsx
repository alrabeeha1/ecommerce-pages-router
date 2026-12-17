import Head from "next/head";

interface PageHeadProps {
  title: string;
  description: string;
}

export default function PageHead({ title, description }: PageHeadProps) {
  return (
    <Head>
      <title>{`${title} | MyShop`}</title>
      <meta name="description" content={description} />
    </Head>
  );
}
