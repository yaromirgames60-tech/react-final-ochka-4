import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import * as z from 'zod';

import apiClient from "#/api/client";
import * as types from "@repo/contract";

const homeSearchSchema = z.object({
  feed: z.literal('following').optional(),
  page: z.number().positive().int().default(1)
})

export const Route = createFileRoute("/")({
  validateSearch: homeSearchSchema,
  component: Home,
});

function Home() {
  const { user } = Route.useRouteContext();
  const searchParams = Route.useSearch();

  const { data, error, isPending } = useQuery<types.MultipleArticlesResponse>({
    queryFn: () => apiClient.articles.all({ page: searchParams.page }),
    queryKey: ['article', 'all', { page: searchParams.page }]
  })

  // const [search, setSearch] = useState<string | null>(q.username ?? null)

  if (error) {
    return (
      <div className="p-8">
        <h1 className="text-4xl font-bold">FastAPI Integration</h1>
        <p>Ошибка: {error.message} </p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <nav>
        <Link to="/">Главная</Link>{" "}
        <Link to="/editor">Написать статью</Link>{" "}
        <Link to="/settings">Настройки</Link>{" "}
        {user ? <Link to="/profile/$username" params={{ username: user.username }}>{user.username}</Link> : <Link to="/login">Вход</Link>}
      </nav>

      <h1 className="text-4xl font-bold">Фаст апи интеграсьон</h1>

      {/* <input
        className="border"
        type="text"
        name="search"
        placeholder='Поиск...'
        value={search ?? ""}
        onChange={e => setSearch(e.target.value)}
      /> */}

      {isPending ? (
        <div className="p-8">
          <h1 className="text-4xl font-bold">Фаст апи интеграсьон</h1>
          <p>Загрузка...</p>
        </div>
      ) : (
        <>
          {!data.articles?.length ? (
            <p>Записей пока нет</p>
          ) : (
            data.articles.map(({ slug, title, description }) => (
              <Link to="/article/$slug" params={{ slug }} key={slug}>
                <article>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </Link>
            ))
          )}

          <section>
            {
              Array
                .from({ length: Math.ceil(data.articlesCount / 20) }, (_value, index) => index + 1)
                .map(value => <Link to="." key={value} search={{ page: value }}>{value}</Link>)
            }
          </section>
        </>
      )}
    </div>
  );
}
