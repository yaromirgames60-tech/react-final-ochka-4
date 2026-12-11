import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "#/api/client";

export const Route = createFileRoute("/profile/$username")({ component: Profile });

function Profile() {
  const { username } = Route.useParams();
 
  const { accessToken, user } = Route.useRouteContext();
  
  const [favorite, setFavorite] = useState(false);
  
  const queryClient = useQueryClient();
  
  const profile = useQuery({ queryKey: ["profile", username, accessToken], queryFn: () => apiClient.profiles.get(username, accessToken) });
  
  const articles = useQuery({ queryKey: ["profile-articles", username, favorite, accessToken], queryFn: () => apiClient.articles.byProfile(username, favorite, accessToken) });
 
  const follow = useMutation({
    mutationFn: () => apiClient.profiles.follow(username, accessToken!, profile.data!.profile.following),
    onSuccess: (data) => queryClient.setQueryData(["profile", username, accessToken], data),
  });
  if (profile.isPending) return <p>Загрузка...</p>;
  
  if (profile.error) return <p>Ошибка: {profile.error.message}</p>;
  
  const info = profile.data.profile;
  
  return <div className="profile-page"><div className="user-info"><div className="container">
    
    {info.image && <img src={info.image} className="user-img" alt="" />}
    <h1>{info.username}</h1><p>{info.bio}</p>
    
    {user?.username === username ? <Link to="/settings">Edit Profile Settings</Link> : accessToken ?
      <button disabled={follow.isPending} onClick={() => follow.mutate()}>{info.following ? "Unfollow" : "Follow"} {info.username}</button> :
      <Link to="/login">Sign in to follow</Link>}
    {follow.error && <p>Ошибка: {follow.error.message}</p>}
  </div></div><div className="container page">
   
    <button onClick={() => setFavorite(false)}>Мои статьи</button>{" "}
   
    <button onClick={() => setFavorite(true)}>Любимые статьи</button>
    {articles.isPending && <p>Загрузка...</p>}
    
    {articles.error && <p>err {articles.error.message}</p>}
   
    {articles.data?.articles.length === 0 && <p>Статей пока нет</p>}
    
    {articles.data?.articles.map((article) => <div className="article-preview" key={article.slug}>
      <h2>{article.title}</h2><p>{article.description}</p><p>{article.author.username} · {article.favoritesCount} ♥</p>
    </div>)}
  </div></div>;
}
