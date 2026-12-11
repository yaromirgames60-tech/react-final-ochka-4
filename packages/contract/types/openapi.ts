// @ts-nocheck
import type * as __TypedOpenapi from "./openapi.types.js";

import { z } from "zod";

// <Schemas>
export type Profile = __TypedOpenapi.Schemas.Profile;
export const Profile = z
  .object({
    username: z.string(),
    bio: z.string().nullable().optional(),
    image: z.string().nullable().optional(),
    following: z.boolean(),
  })
  .catchall(z.unknown());

export type Article = __TypedOpenapi.Schemas.Article;
export const Article = z
  .object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    body: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    tagList: z.array(z.string()),
    author: Profile,
    favorited: z.boolean(),
    favoritesCount: z.number().int(),
  })
  .catchall(z.unknown());

export type Comment = __TypedOpenapi.Schemas.Comment;
export const Comment = z
  .object({ id: z.number().int(), body: z.string(), createdAt: z.string(), updatedAt: z.string(), author: Profile })
  .catchall(z.unknown());

export type ValidationError = __TypedOpenapi.Schemas.ValidationError;
export const ValidationError = z
  .object({
    loc: z.array(z.union([z.string(), z.number().int()])),
    msg: z.string(),
    type: z.string(),
    input: z.unknown().optional(),
    ctx: z.record(z.string(), z.unknown()).optional(),
  })
  .catchall(z.unknown());

export type HTTPValidationError = __TypedOpenapi.Schemas.HTTPValidationError;
export const HTTPValidationError = z
  .object({ detail: z.array(ValidationError) })
  .partial()
  .catchall(z.unknown());

export type LoginUser = __TypedOpenapi.Schemas.LoginUser;
export const LoginUser = z.object({ email: z.email(), password: z.string() }).catchall(z.unknown());

export type LoginUserRequest = __TypedOpenapi.Schemas.LoginUserRequest;
export const LoginUserRequest = z.object({ user: LoginUser }).catchall(z.unknown());

export type MultipleArticlesResponse = __TypedOpenapi.Schemas.MultipleArticlesResponse;
export const MultipleArticlesResponse = z
  .object({ articles: z.array(Article), articlesCount: z.number().int() })
  .catchall(z.unknown());

export type MultipleCommentsResponse = __TypedOpenapi.Schemas.MultipleCommentsResponse;
export const MultipleCommentsResponse = z.object({ comments: z.array(Comment) }).catchall(z.unknown());

export type NewArticle = __TypedOpenapi.Schemas.NewArticle;
export const NewArticle = z
  .object({
    title: z.string().min(1),
    description: z.string().min(1),
    body: z.string().min(1),
    tagList: z.array(z.string()),
  })
  .catchall(z.unknown());

export type NewArticleRequest = __TypedOpenapi.Schemas.NewArticleRequest;
export const NewArticleRequest = z.object({ article: NewArticle }).catchall(z.unknown());

export type NewComment = __TypedOpenapi.Schemas.NewComment;
export const NewComment = z.object({ body: z.string().min(1) }).catchall(z.unknown());

export type NewCommentRequest = __TypedOpenapi.Schemas.NewCommentRequest;
export const NewCommentRequest = z.object({ comment: NewComment }).catchall(z.unknown());

export type NewUser = __TypedOpenapi.Schemas.NewUser;
export const NewUser = z
  .object({ email: z.email(), username: z.string().min(1), password: z.string().min(8) })
  .catchall(z.unknown());

export type NewUserRequest = __TypedOpenapi.Schemas.NewUserRequest;
export const NewUserRequest = z.object({ user: NewUser }).catchall(z.unknown());

export type ProfileResponse = __TypedOpenapi.Schemas.ProfileResponse;
export const ProfileResponse = z.object({ profile: Profile }).catchall(z.unknown());

export type SingleArticleResponse = __TypedOpenapi.Schemas.SingleArticleResponse;
export const SingleArticleResponse = z.object({ article: Article }).catchall(z.unknown());

export type SingleCommentResponse = __TypedOpenapi.Schemas.SingleCommentResponse;
export const SingleCommentResponse = z.object({ comment: Comment }).catchall(z.unknown());

export type TagsResponse = __TypedOpenapi.Schemas.TagsResponse;
export const TagsResponse = z.object({ tags: z.array(z.string()) }).catchall(z.unknown());

export type UpdateArticle = __TypedOpenapi.Schemas.UpdateArticle;
export const UpdateArticle = z
  .object({ title: z.string().nullable(), description: z.string().nullable(), body: z.string().nullable() })
  .partial()
  .catchall(z.unknown());

export type UpdateArticleRequest = __TypedOpenapi.Schemas.UpdateArticleRequest;
export const UpdateArticleRequest = z.object({ article: UpdateArticle }).catchall(z.unknown());

export type UpdateUser = __TypedOpenapi.Schemas.UpdateUser;
export const UpdateUser = z
  .object({
    username: z.string().nullable(),
    email: z.email().nullable(),
    bio: z.string().nullable(),
    image: z.string().nullable(),
  })
  .partial()
  .catchall(z.unknown());

export type UpdateUserRequest = __TypedOpenapi.Schemas.UpdateUserRequest;
export const UpdateUserRequest = z.object({ user: UpdateUser }).catchall(z.unknown());

export type User = __TypedOpenapi.Schemas.User;
export const User = z
  .object({
    username: z.string(),
    email: z.string(),
    bio: z.string().nullable().optional(),
    image: z.string().nullable().optional(),
    token: z.string(),
  })
  .catchall(z.unknown());

export type UserResponse = __TypedOpenapi.Schemas.UserResponse;
export const UserResponse = z.object({ user: User }).catchall(z.unknown());

// </Schemas>
