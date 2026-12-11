export namespace Schemas {
  // <Schemas>
  export type Profile = { username: string; bio?: string | null; image?: string | null; following: boolean } & Record<
    string,
    unknown
  >;
  export type Article = {
    title: string;
    slug: string;
    description: string;
    body: string;
    createdAt: string;
    updatedAt: string;
    tagList: Array<string>;
    author: Profile;
    favorited: boolean;
    favoritesCount: number;
  } & Record<string, unknown>;
  export type Comment = { id: number; body: string; createdAt: string; updatedAt: string; author: Profile } & Record<
    string,
    unknown
  >;
  export type ValidationError = {
    loc: Array<string | number>;
    msg: string;
    type: string;
    input?: unknown;
    ctx?: Record<string, unknown>;
  } & Record<string, unknown>;
  export type HTTPValidationError = Partial<{ detail: Array<ValidationError> }> & Record<string, unknown>;
  export type LoginUser = { email: string; password: string } & Record<string, unknown>;
  export type LoginUserRequest = { user: LoginUser } & Record<string, unknown>;
  export type MultipleArticlesResponse = { articles: Array<Article>; articlesCount: number } & Record<string, unknown>;
  export type MultipleCommentsResponse = { comments: Array<Comment> } & Record<string, unknown>;
  export type NewArticle = { title: string; description: string; body: string; tagList: Array<string> } & Record<
    string,
    unknown
  >;
  export type NewArticleRequest = { article: NewArticle } & Record<string, unknown>;
  export type NewComment = { body: string } & Record<string, unknown>;
  export type NewCommentRequest = { comment: NewComment } & Record<string, unknown>;
  export type NewUser = { email: string; username: string; password: string } & Record<string, unknown>;
  export type NewUserRequest = { user: NewUser } & Record<string, unknown>;
  export type ProfileResponse = { profile: Profile } & Record<string, unknown>;
  export type SingleArticleResponse = { article: Article } & Record<string, unknown>;
  export type SingleCommentResponse = { comment: Comment } & Record<string, unknown>;
  export type TagsResponse = { tags: Array<string> } & Record<string, unknown>;
  export type UpdateArticle = Partial<{ title: string | null; description: string | null; body: string | null }> &
    Record<string, unknown>;
  export type UpdateArticleRequest = { article: UpdateArticle } & Record<string, unknown>;
  export type UpdateUser = Partial<{
    username: string | null;
    email: string | null;
    bio: string | null;
    image: string | null;
  }> &
    Record<string, unknown>;
  export type UpdateUserRequest = { user: UpdateUser } & Record<string, unknown>;
  export type User = {
    username: string;
    email: string;
    bio?: string | null;
    image?: string | null;
    token: string;
  } & Record<string, unknown>;
  export type UserResponse = { user: User } & Record<string, unknown>;

  // </Schemas>
}

export namespace Endpoints {
  // <Endpoints>

  /**
   * Get most recent articles globally. Use query parameters to filter results. Auth is optional
   */
  export type get_GetArticles = {
    method: "GET";
    path: "/articles";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      query?: Partial<{
        limit: number;
        offset: number;
        author: string | null;
        tag: string | null;
        favorited: string | null;
      }>;
    };
    responses: { 200: Schemas.MultipleArticlesResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Create an article. Auth is required
   */
  export type post_CreateArticle = {
    method: "POST";
    path: "/articles";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      body: Schemas.NewArticleRequest;
    };
    responses: { 200: Schemas.SingleArticleResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Get most recent articles from users you follow. Use query parameters to limit. Auth is required
   */
  export type get_GetArticlesFeed = {
    method: "GET";
    path: "/articles/feed";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      query?: Partial<{ limit: number; offset: number }>;
    };
    responses: { 200: Schemas.MultipleArticlesResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Get an article. Auth not required
   */
  export type get_GetArticle = {
    method: "GET";
    path: "/articles/{slug}";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: { slug: string };
    };
    responses: { 200: Schemas.SingleArticleResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Update an article. Auth is required
   */
  export type put_UpdateArticle = {
    method: "PUT";
    path: "/articles/{slug}";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: { slug: string };

      body: Schemas.UpdateArticleRequest;
    };
    responses: { 200: Schemas.SingleArticleResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Delete an article. Auth is required
   */
  export type delete_DeleteArticle = {
    method: "DELETE";
    path: "/articles/{slug}";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: { slug: string };
    };
    responses: { 200: unknown; 422: Schemas.HTTPValidationError };
  };
  /**
   * Get the comments for an article. Auth is optional
   */
  export type get_GetArticleComments = {
    method: "GET";
    path: "/articles/{slug}/comments";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: { slug: string };
    };
    responses: { 200: Schemas.MultipleCommentsResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Create a comment for an article. Auth is required
   */
  export type post_CreateArticleComment = {
    method: "POST";
    path: "/articles/{slug}/comments";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: { slug: string };

      body: Schemas.NewCommentRequest;
    };
    responses: { 200: Schemas.SingleCommentResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Delete a comment for an article. Auth is required
   */
  export type delete_DeleteArticleComment = {
    method: "DELETE";
    path: "/articles/{slug}/comments/{commentId}";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: { slug: string; commentId: number };
    };
    responses: { 200: unknown; 422: Schemas.HTTPValidationError };
  };
  /**
   * Favorite an article. Auth is required
   */
  export type post_CreateArticleFavorite = {
    method: "POST";
    path: "/articles/{slug}/favorite";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: { slug: string };
    };
    responses: { 200: Schemas.SingleArticleResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Unfavorite an article. Auth is required
   */
  export type delete_DeleteArticleFavorite = {
    method: "DELETE";
    path: "/articles/{slug}/favorite";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: { slug: string };
    };
    responses: { 200: Schemas.SingleArticleResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Get a profile of a user of the system. Auth is optional
   */
  export type get_GetProfileByUsername = {
    method: "GET";
    path: "/profiles/{username}";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: {
        /**
         * Username of the profile to get
         */
        username: string;
      };
    };
    responses: { 200: Schemas.ProfileResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Follow a user by username
   */
  export type post_FollowUserByUsername = {
    method: "POST";
    path: "/profiles/{username}/follow";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: {
        /**
         * Username of the profile you want to follow
         */
        username: string;
      };
    };
    responses: { 200: Schemas.ProfileResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Unfollow a user by username
   */
  export type delete_UnfollowUserByUsername = {
    method: "DELETE";
    path: "/profiles/{username}/follow";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      path: {
        /**
         * Username of the profile you want to unfollow
         */
        username: string;
      };
    };
    responses: { 200: Schemas.ProfileResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Get tags. Auth not required
   */
  export type get_GetTags = {
    method: "GET";
    path: "/tags";
    requestFormat: "json";
    responseFormat: "json";
    parameters: never;
    responses: { 200: Schemas.TagsResponse };
  };
  /**
   * Register a new user
   */
  export type post_CreateUser = {
    method: "POST";
    path: "/users";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      body: Schemas.NewUserRequest;
    };
    responses: { 200: Schemas.UserResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Login for existing user
   */
  export type post_Login = {
    method: "POST";
    path: "/users/login";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      body: Schemas.LoginUserRequest;
    };
    responses: { 200: Schemas.UserResponse; 422: Schemas.HTTPValidationError };
  };
  /**
   * Gets the currently logged-in user
   */
  export type get_GetCurrentUser = {
    method: "GET";
    path: "/user";
    requestFormat: "json";
    responseFormat: "json";
    parameters: never;
    responses: { 200: Schemas.UserResponse };
  };
  /**
   * Updated user information for current user
   */
  export type put_UpdateCurrentUser = {
    method: "PUT";
    path: "/user";
    requestFormat: "json";
    responseFormat: "json";
    parameters: {
      body: Schemas.UpdateUserRequest;
    };
    responses: { 200: Schemas.UserResponse; 422: Schemas.HTTPValidationError };
  };

  // </Endpoints>
}

// <EndpointByMethod>
export type EndpointByMethod = {
  get: {
    "/articles": Endpoints.get_GetArticles;
    "/articles/feed": Endpoints.get_GetArticlesFeed;
    "/articles/{slug}": Endpoints.get_GetArticle;
    "/articles/{slug}/comments": Endpoints.get_GetArticleComments;
    "/profiles/{username}": Endpoints.get_GetProfileByUsername;
    "/tags": Endpoints.get_GetTags;
    "/user": Endpoints.get_GetCurrentUser;
  };
  post: {
    "/articles": Endpoints.post_CreateArticle;
    "/articles/{slug}/comments": Endpoints.post_CreateArticleComment;
    "/articles/{slug}/favorite": Endpoints.post_CreateArticleFavorite;
    "/profiles/{username}/follow": Endpoints.post_FollowUserByUsername;
    "/users": Endpoints.post_CreateUser;
    "/users/login": Endpoints.post_Login;
  };
  put: {
    "/articles/{slug}": Endpoints.put_UpdateArticle;
    "/user": Endpoints.put_UpdateCurrentUser;
  };
  delete: {
    "/articles/{slug}": Endpoints.delete_DeleteArticle;
    "/articles/{slug}/comments/{commentId}": Endpoints.delete_DeleteArticleComment;
    "/articles/{slug}/favorite": Endpoints.delete_DeleteArticleFavorite;
    "/profiles/{username}/follow": Endpoints.delete_UnfollowUserByUsername;
  };
};

// </EndpointByMethod>

// <EndpointByMethod.Shorthands>
export type GetEndpoints = EndpointByMethod["get"];
export type PostEndpoints = EndpointByMethod["post"];
export type PutEndpoints = EndpointByMethod["put"];
export type DeleteEndpoints = EndpointByMethod["delete"];
// </EndpointByMethod.Shorthands>
