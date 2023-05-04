// pages/articles/[slug].tsx
import { GetStaticPaths, GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import { Article } from '../../lib/database.types';
import { ParsedUrlQuery } from 'querystring';
import ArticleDetail from '@/components/articleDetail';
import { supabase } from '../../lib/supabase';

interface Params extends ParsedUrlQuery {
  slug: string;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const { data, error } = await supabase
    .from('Articles')
    .select('slug');

  if (error) {
    console.error('Error fetching articles:', error.message);
    return {
      paths: [],
      fallback: 'blocking',
    };
  }

  const articles: Article[] = data as Article[];

  const paths = articles.map((article) => ({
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
  const { data, error } = await supabase
    .from('Articles')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching article:', error.message);
    return { notFound: true };
  }

  const article: Article = data as Article;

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
      <ArticleDetail article={article} />
    </div>
  );
};

export default ArticlePage;
