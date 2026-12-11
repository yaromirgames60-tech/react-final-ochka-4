import { createFileRoute, redirect } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { NewArticle, type NewArticle as Article } from "@repo/contract";
import apiClient from "#/api/client";

export const Route = createFileRoute("/editor")({
  beforeLoad: ({ context }) => { if (!context.accessToken) throw redirect({ to: "/login" }); },
  component: Editor,
});

function Editor() {
  const { accessToken } = Route.useRouteContext();
  const { register, handleSubmit, formState } = useForm<Article>({
    resolver: zodResolver(NewArticle), defaultValues: { tagList: [] },
  });
  const mutation = useMutation({ mutationFn: (article: Article) => apiClient.articles.create(article, accessToken!) });

  return <div className="editor-page"><div className="container page">
    <h1>Новая статья</h1>
    {mutation.error && <p>err {mutation.error.message}</p>}
    
    {mutation.data && <p>статья залита{mutation.data.article.title}</p>}
    <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
      
      <input placeholder="название статьи" {...register("title")} />
      <p>{formState.errors.title?.message}</p>
      
      <input placeholder="О чем она?" {...register("description")} />
      <p>{formState.errors.description?.message}</p>
      
      <textarea rows={8} placeholder="напиши тутова" {...register("body")} />
      
      <p>{formState.errors.body?.message}</p>
      <input placeholder="хэш теги через запятую" {...register("tagList", { setValueAs: (value: string | string[]) => Array.isArray(value) ? value : value.split(",").map((tag) => tag.trim()).filter(Boolean) })} />
      
      <button disabled={mutation.isPending}>Publish Article</button>
    </form>
  </div></div>;
}
