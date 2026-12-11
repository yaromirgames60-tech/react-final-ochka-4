import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod";
import apiClient from "#/api/client";
import * as types from "@repo/contract";

export const Route = createFileRoute("/register")({
  component: Register,
});

function Register() {
  const { register, formState, handleSubmit } = useForm({
    resolver: zodResolver(types.NewUser)
  })

  const { setAccessToken } = Route.useRouteContext();
  const navigate = Route.useNavigate();

  const { error, isPending, mutate } = useMutation<
    types.UserResponse,
    types.HTTPValidationError,
    types.NewUser
  >({
    mutationFn: apiClient.auth.register,
    onSuccess: (result) => {
      setAccessToken(result.user.token);
      navigate({ to: "/" });
    },
  });

  return isPending ? (
    <p>Загрузка...</p>
  ) : (
    <form method="post" onSubmit={handleSubmit(data => { mutate(data) })}>
      {error ? <p>Ошибка {error.detail?.at(0)?.msg ?? ""}</p> : null}

      <input type="text" placeholder="Логин" {...register('username')} />
      <p>{formState.errors.username?.message ?? ""}</p>

      <input type="email" placeholder="Почта" {...register('email')} />
      <p>{formState.errors.email?.message ?? ""}</p>

      <input type="password" placeholder="Пароль" {...register('password')} />
      <p>{formState.errors.password?.message ?? ""}</p>

      <button type="submit">Зарегистрироваться</button>
    </form>
  );
}
