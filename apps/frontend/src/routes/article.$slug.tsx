import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from "@tanstack/react-query";

import apiClient from "#/api/client";
import * as types from "@repo/contract";

export const Route = createFileRoute('/article/$slug')({
  component: ArticleDetails,
})

function ArticleDetails() {
  const { slug } = Route.useParams()

  const { data, error, isPending } = useQuery<types.SingleArticleResponse>({
    queryFn: () => apiClient.articles.one({ slug }),
    queryKey: ['article', 'one', slug]
  })

  return isPending ? 'Loading...' : (
    <main>
      <h2>{data?.article.title}</h2>
      <p>{data?.article.description}</p>
      <p>{data?.article.body}</p>
    </main>
  )
}
