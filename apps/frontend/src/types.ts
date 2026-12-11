export type ArticleItem = {
  title: string;
  slug: string;
};

export type ArticlesAll = {
  articles: ArticleItem[];
};

export type RecordQueryParams = {
  accessToken: string | null;
  authorId: string | null;
};

export type UserSearch = {
  username?: string;
};

export type LoginResultData = {
  data: {
    access_token: string;
  };
};

export type GetMeResultData = {
  username: string;
  role: "user" | "admin";
};

export type LoginMutationParams = {
  username: string;
  password: string;
};
