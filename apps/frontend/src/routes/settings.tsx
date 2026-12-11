import { createFileRoute, redirect } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UpdateUser, type UpdateUser as User } from "@repo/contract";
import apiClient from "#/api/client";

export const Route = createFileRoute("/settings")({
  beforeLoad: ({ context }) => { if (!context.accessToken) throw redirect({ to: "/login" }); },
  component: Settings,
});

function Settings() {
  const { user, accessToken, setAccessToken, setUser } = Route.useRouteContext();
  const navigate = Route.useNavigate();
  if (!user) return <p>Загрузка...</p>;
  return <SettingsForm user={user} accessToken={accessToken!} onUpdate={(result) => { setUser(result); setAccessToken(result.token); }} onLogout={() => { setAccessToken(null); navigate({ to: "/login" }); }} />;
}

function SettingsForm({ user, accessToken, onUpdate, onLogout }: { user: import("@repo/contract").User; accessToken: string; onUpdate: (user: import("@repo/contract").User) => void; onLogout: () => void }) {
  const { register, handleSubmit, formState } = useForm<User>({ resolver: zodResolver(UpdateUser), defaultValues: { username: user.username, email: user.email, bio: user.bio ?? "", image: user.image ?? "" } });
  const mutation = useMutation({ mutationFn: (data: User) => apiClient.auth.update(data, accessToken), onSuccess: (result) => onUpdate(result.user) });
  return <div className="settings-page"><div className="container page">
    <h1>Настройки профиля</h1>
    {mutation.error && <p>err {mutation.error.message}</p>}
    
    {mutation.isSuccess && <p>Настройки сохранены</p>}
    
    <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
      <input placeholder="УРЛ для фотки" {...register("image")} />
      
      <input placeholder="Твое имя" {...register("username")} />
      <textarea rows={8} placeholder="Напиши тут о себе" {...register("bio")} />
      
      <input type="email" placeholder="Email" {...register("email")} />
      <p>{formState.errors.email?.message}</p>
      
      <button disabled={mutation.isPending}>Подтвердить</button>
    </form>
    <hr /><button onClick={onLogout}>Или выходи</button>
  </div></div>;
}
