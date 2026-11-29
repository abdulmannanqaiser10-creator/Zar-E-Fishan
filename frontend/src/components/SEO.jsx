import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = 'Zar-E-Fishan | Premium Interior Design',
  description = 'Zar-E-Fishan crafts timeless residential and commercial interiors with refined aesthetics and meticulous detailing.',
  image,
}) => {
  const absoluteImage = image
    ? image.startsWith('http')
      ? image
      : `https://zar-e-fishan.vercel.app${image}`
    : undefined;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {absoluteImage && <meta property="og:image" content={absoluteImage} />}
      {absoluteImage && <meta name="twitter:card" content="summary_large_image" />}
      {absoluteImage && <meta name="twitter:image" content={absoluteImage} />}
    </Helmet>
  );
};

export default SEO;
