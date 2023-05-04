// pages/articles/[slug].tsx
import { GetStaticPaths, GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import { Article } from '../../lib/database.types';
import { ParsedUrlQuery } from 'querystring';
import ArticleDetail from '@/components/articleDetail';
import styles from '@/styles/articleDetail.module.scss';

interface Params extends ParsedUrlQuery {
  slug: string;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/allArticles`);
  const data: Article[] = await res.json();

  const paths = data.map((article) => ({
    params: { slug: article.slug },
  }));

  return {
    paths,
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  if (!params) {
    return { notFound: true };
  }

  const { slug } = params as Params;
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/articleBySlug?slug=${slug}`);
  const article: Article = await res.json();
  console.log(`getStaticProps: ${article}`)
  if (!res.ok) {
    console.error(`Error fetching data: ${res.statusText}`);
  }

  if (res.headers.get('Content-Type') !== 'application/json') {
    console.error('Unexpected content type, expected JSON');
}

  return {
    props: {
      article,
    },
    revalidate: 60, // revalidate every 60 seconds
  };
};

interface ArticlePageProps {
  article: Article;
}

const ArticlePage: React.FC<ArticlePageProps> = ({ article }) => {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Loading...</div>;
  }

  return (
    <div className="articleDetailBody">
    <ArticleDetail article={article}/>
    </div>
  );
};

export default ArticlePage;
