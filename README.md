https://docs.realworld.show/introduction/

https://www.figma.com/design/XsMtCsBgjaxrEkhqvFLfw7/Conduit--Community-?node-id=28-21&p=f&t=vnvwZ3X9x2aURBAs-0

**Realworld** - социальная блоггинг-платформа (клон Medium.com). Базовая функциональность:

- аутентификация через JWT (страницы логина и регистрации + кнопка выхода на странице настроек);
- CRU-функционал для пользователей (удаление не требуется);
- CRUD-функционал для статей;
- CR-D-функционал для комментариев к статьям (обновление не требуется)
- пагинированный вывод списка статей;
- функционал любимых статей; 
- функционал подписки на пользователей.

## Страницы

### Главная страница (URL: `/`)

Содержит до трёх вкладок:
- _глобальная лента_ (по умолчанию);
- _персонифицированная лента_ (для залогиненных пользователей) 
- вкладка с именем тега (появляется при клике на тег из блока популярных тегов);

Помимо этого, содержит блок со списком тегов и блок пагинации.

Референс для итоговой вёрстки:

```html
<div class="home-page">
  <div class="banner">
    <div class="container">
      <h1 class="logo-font">conduit</h1>
      <p>A place to share your knowledge.</p>
    </div>
  </div>

  <div class="container page">
    <div class="row">
      <div class="col-md-9">
        <div class="feed-toggle">
          <ul class="nav nav-pills outline-active">
            <li class="nav-item">
              <a class="nav-link" href="">Your Feed</a>
            </li>
            <li class="nav-item">
              <a class="nav-link active" href="">Global Feed</a>
            </li>
          </ul>
        </div>

        <div class="article-preview">
          <div class="article-meta">
            <a href="/profile/eric-simons"><img src="http://i.imgur.com/Qr71crq.jpg" /></a>
            <div class="info">
              <a href="/profile/eric-simons" class="author">Eric Simons</a>
              <span class="date">January 20th</span>
            </div>
            <button class="btn btn-outline-primary btn-sm pull-xs-right">
              <i class="ion-heart"></i> 29
            </button>
          </div>
          <a href="/article/how-to-build-webapps-that-scale" class="preview-link">
            <h1>How to build webapps that scale</h1>
            <p>This is the description for the post.</p>
            <span>Read more...</span>
            <ul class="tag-list">
              <li class="tag-default tag-pill tag-outline">realworld</li>
              <li class="tag-default tag-pill tag-outline">implementations</li>
            </ul>
          </a>
        </div>

        <div class="article-preview">
          <div class="article-meta">
            <a href="/profile/albert-pai"><img src="http://i.imgur.com/N4VcUeJ.jpg" /></a>
            <div class="info">
              <a href="/profile/albert-pai" class="author">Albert Pai</a>
              <span class="date">January 20th</span>
            </div>
            <button class="btn btn-outline-primary btn-sm pull-xs-right">
              <i class="ion-heart"></i> 32
            </button>
          </div>
          <a href="/article/the-song-you" class="preview-link">
            <h1>The song you won't ever stop singing. No matter how hard you try.</h1>
            <p>This is the description for the post.</p>
            <span>Read more...</span>
            <ul class="tag-list">
              <li class="tag-default tag-pill tag-outline">realworld</li>
              <li class="tag-default tag-pill tag-outline">implementations</li>
            </ul>
          </a>
        </div>

        <ul class="pagination">
          <li class="page-item active">
            <a class="page-link" href="">1</a>
          </li>
          <li class="page-item">
            <a class="page-link" href="">2</a>
          </li>
        </ul>
      </div>

      <div class="col-md-3">
        <div class="sidebar">
          <p>Popular Tags</p>

          <div class="tag-list">
            <a href="" class="tag-pill tag-default">programming</a>
            <a href="" class="tag-pill tag-default">javascript</a>
            <a href="" class="tag-pill tag-default">emberjs</a>
            <a href="" class="tag-pill tag-default">angularjs</a>
            <a href="" class="tag-pill tag-default">react</a>
            <a href="" class="tag-pill tag-default">mean</a>
            <a href="" class="tag-pill tag-default">node</a>
            <a href="" class="tag-pill tag-default">rails</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Страницы логина и регистрации (URL: `/login`, `/register`)

По умолчанию используют JWT-стратегию (токен хранится в localStorage), но по согласованию с бэкендом она может быть заменена на стратегию сессионных кук.

Референс для итоговой вёрстки логина:

```html
<div class="auth-page">
  <div class="container page">
    <div class="row">
      <div class="col-md-6 offset-md-3 col-xs-12">
        <h1 class="text-xs-center">Sign in</h1>
        <p class="text-xs-center">
          <a href="/register">Need an account?</a>
        </p>

        <ul class="error-messages">
          <li>That email is already taken</li>
        </ul>

        <form>
          <fieldset class="form-group">
            <input class="form-control form-control-lg" type="text" placeholder="Email" />
          </fieldset>
          <fieldset class="form-group">
            <input class="form-control form-control-lg" type="password" placeholder="Password" />
          </fieldset>
          <button class="btn btn-lg btn-primary pull-xs-right">Sign in</button>
        </form>
      </div>
    </div>
  </div>
</div>
```

Референс для итоговой вёрстки регистрации:

```html
<div class="auth-page">
  <div class="container page">
    <div class="row">
      <div class="col-md-6 offset-md-3 col-xs-12">
        <h1 class="text-xs-center">Sign up</h1>
        <p class="text-xs-center">
          <a href="/login">Have an account?</a>
        </p>

        <ul class="error-messages">
          <li>That email is already taken</li>
        </ul>

        <form>
          <fieldset class="form-group">
            <input class="form-control form-control-lg" type="text" placeholder="Username" />
          </fieldset>
          <fieldset class="form-group">
            <input class="form-control form-control-lg" type="text" placeholder="Email" />
          </fieldset>
          <fieldset class="form-group">
            <input class="form-control form-control-lg" type="password" placeholder="Password" />
          </fieldset>
          <button class="btn btn-lg btn-primary pull-xs-right">Sign up</button>
        </form>
      </div>
    </div>
  </div>
</div>
```

### Страница настроек (URL: `/settings`)

Референс для итоговой верстки:

```html
<div class="settings-page">
  <div class="container page">
    <div class="row">
      <div class="col-md-6 offset-md-3 col-xs-12">
        <h1 class="text-xs-center">Your Settings</h1>

        <ul class="error-messages">
          <li>That name is required</li>
        </ul>

        <form>
          <fieldset>
            <fieldset class="form-group">
              <input class="form-control" type="text" placeholder="URL of profile picture" />
            </fieldset>
            <fieldset class="form-group">
              <input class="form-control form-control-lg" type="text" placeholder="Your Name" />
            </fieldset>
            <fieldset class="form-group">
              <textarea
                class="form-control form-control-lg"
                rows="8"
                placeholder="Short bio about you"
              ></textarea>
            </fieldset>
            <fieldset class="form-group">
              <input class="form-control form-control-lg" type="text" placeholder="Email" />
            </fieldset>
            <fieldset class="form-group">
              <input
                class="form-control form-control-lg"
                type="password"
                placeholder="New Password"
              />
            </fieldset>
            <button class="btn btn-lg btn-primary pull-xs-right">Update Settings</button>
          </fieldset>
        </form>
        <hr />
        <button class="btn btn-outline-danger">Or click here to logout.</button>
      </div>
    </div>
  </div>
</div>
```

### Страницы создания и редактирования статей авторами (URL: `/editor`, `/editor/article-slug-here` )

Референс для итоговой верстки:

```html
<div class="editor-page">
  <div class="container page">
    <div class="row">
      <div class="col-md-10 offset-md-1 col-xs-12">
        <ul class="error-messages">
          <li>That title is required</li>
        </ul>

        <form>
          <fieldset>
            <fieldset class="form-group">
              <input type="text" class="form-control form-control-lg" placeholder="Article Title" />
            </fieldset>
            <fieldset class="form-group">
              <input type="text" class="form-control" placeholder="What's this article about?" />
            </fieldset>
            <fieldset class="form-group">
              <textarea
                class="form-control"
                rows="8"
                placeholder="Write your article (in markdown)"
              ></textarea>
            </fieldset>
            <fieldset class="form-group">
              <input type="text" class="form-control" placeholder="Enter tags" />
              <div class="tag-list">
                <span class="tag-default tag-pill"> <i class="ion-close-round"></i> tag </span>
              </div>
            </fieldset>
            <button class="btn btn-lg pull-xs-right btn-primary" type="button">
              Publish Article
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  </div>
</div>
```

### Страница статьи (URL: `/article/article-slug-here` )

Содержит:
  - кнопку удаления статьи (только для автора статьи);
  - отрендеренный markdown, получаемый с бэкенда;
  - секцию с комментариями;
  - кнопку удаления комментария (только для авторов комментариев).

Референс для итоговой верстки:

// TODO : update to switch between follow/favorite AND edit/delete

```html
<div class="article-page">
  <div class="banner">
    <div class="container">
      <h1>How to build webapps that scale</h1>

      <div class="article-meta">
        <a href="/profile/eric-simons"><img src="http://i.imgur.com/Qr71crq.jpg" /></a>
        <div class="info">
          <a href="/profile/eric-simons" class="author">Eric Simons</a>
          <span class="date">January 20th</span>
        </div>
        <button class="btn btn-sm btn-outline-secondary">
          <i class="ion-plus-round"></i>
          &nbsp; Follow Eric Simons <span class="counter">(10)</span>
        </button>
        &nbsp;&nbsp;
        <button class="btn btn-sm btn-outline-primary">
          <i class="ion-heart"></i>
          &nbsp; Favorite Post <span class="counter">(29)</span>
        </button>
        <button class="btn btn-sm btn-outline-secondary">
          <i class="ion-edit"></i> Edit Article
        </button>
        <button class="btn btn-sm btn-outline-danger">
          <i class="ion-trash-a"></i> Delete Article
        </button>
      </div>
    </div>
  </div>

  <div class="container page">
    <div class="row article-content">
      <div class="col-md-12">
        <p>
          Web development technologies have evolved at an incredible clip over the past few years.
        </p>
        <h2 id="introducing-ionic">Introducing RealWorld.</h2>
        <p>It's a great solution for learning how other frameworks work.</p>
        <ul class="tag-list">
          <li class="tag-default tag-pill tag-outline">realworld</li>
          <li class="tag-default tag-pill tag-outline">implementations</li>
        </ul>
      </div>
    </div>

    <hr />

    <div class="article-actions">
      <div class="article-meta">
        <a href="profile.html"><img src="http://i.imgur.com/Qr71crq.jpg" /></a>
        <div class="info">
          <a href="" class="author">Eric Simons</a>
          <span class="date">January 20th</span>
        </div>

        <button class="btn btn-sm btn-outline-secondary">
          <i class="ion-plus-round"></i>
          &nbsp; Follow Eric Simons
        </button>
        &nbsp;
        <button class="btn btn-sm btn-outline-primary">
          <i class="ion-heart"></i>
          &nbsp; Favorite Article <span class="counter">(29)</span>
        </button>
        <button class="btn btn-sm btn-outline-secondary">
          <i class="ion-edit"></i> Edit Article
        </button>
        <button class="btn btn-sm btn-outline-danger">
          <i class="ion-trash-a"></i> Delete Article
        </button>
      </div>
    </div>

    <div class="row">
      <div class="col-xs-12 col-md-8 offset-md-2">
        <form class="card comment-form">
          <div class="card-block">
            <textarea class="form-control" placeholder="Write a comment..." rows="3"></textarea>
          </div>
          <div class="card-footer">
            <img src="http://i.imgur.com/Qr71crq.jpg" class="comment-author-img" />
            <button class="btn btn-sm btn-primary">Post Comment</button>
          </div>
        </form>

        <div class="card">
          <div class="card-block">
            <p class="card-text">
              With supporting text below as a natural lead-in to additional content.
            </p>
          </div>
          <div class="card-footer">
            <a href="/profile/author" class="comment-author">
              <img src="http://i.imgur.com/Qr71crq.jpg" class="comment-author-img" />
            </a>
            &nbsp;
            <a href="/profile/jacob-schmidt" class="comment-author">Jacob Schmidt</a>
            <span class="date-posted">Dec 29th</span>
          </div>
        </div>

        <div class="card">
          <div class="card-block">
            <p class="card-text">
              With supporting text below as a natural lead-in to additional content.
            </p>
          </div>
          <div class="card-footer">
            <a href="/profile/author" class="comment-author">
              <img src="http://i.imgur.com/Qr71crq.jpg" class="comment-author-img" />
            </a>
            &nbsp;
            <a href="/profile/jacob-schmidt" class="comment-author">Jacob Schmidt</a>
            <span class="date-posted">Dec 29th</span>
            <span class="mod-options">
              <i class="ion-trash-a"></i>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Страница профиля (URL: `/profile/:username`, `/profile/:username/favorites`)

Содержит:  
  - базовую информацию о пользователе; 
  - список созданных автором статей или список любимых статей пользователя.

Референс для итоговой верстки:

```html
<div class="profile-page">
  <div class="user-info">
    <div class="container">
      <div class="row">
        <div class="col-xs-12 col-md-10 offset-md-1">
          <img src="http://i.imgur.com/Qr71crq.jpg" class="user-img" />
          <h4>Eric Simons</h4>
          <p>
            Cofounder @GoThinkster, lived in Aol's HQ for a few months, kinda looks like Peeta from
            the Hunger Games
          </p>
          <button class="btn btn-sm btn-outline-secondary action-btn">
            <i class="ion-plus-round"></i>
            &nbsp; Follow Eric Simons
          </button>
          <button class="btn btn-sm btn-outline-secondary action-btn">
            <i class="ion-gear-a"></i>
            &nbsp; Edit Profile Settings
          </button>
        </div>
      </div>
    </div>
  </div>

  <div class="container">
    <div class="row">
      <div class="col-xs-12 col-md-10 offset-md-1">
        <div class="articles-toggle">
          <ul class="nav nav-pills outline-active">
            <li class="nav-item">
              <a class="nav-link active" href="">My Articles</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="">Favorited Articles</a>
            </li>
          </ul>
        </div>

        <div class="article-preview">
          <div class="article-meta">
            <a href="/profile/eric-simons"><img src="http://i.imgur.com/Qr71crq.jpg" /></a>
            <div class="info">
              <a href="/profile/eric-simons" class="author">Eric Simons</a>
              <span class="date">January 20th</span>
            </div>
            <button class="btn btn-outline-primary btn-sm pull-xs-right">
              <i class="ion-heart"></i> 29
            </button>
          </div>
          <a href="/article/how-to-buil-webapps-that-scale" class="preview-link">
            <h1>How to build webapps that scale</h1>
            <p>This is the description for the post.</p>
            <span>Read more...</span>
            <ul class="tag-list">
              <li class="tag-default tag-pill tag-outline">realworld</li>
              <li class="tag-default tag-pill tag-outline">implementations</li>
            </ul>
          </a>
        </div>

        <div class="article-preview">
          <div class="article-meta">
            <a href="/profile/albert-pai"><img src="http://i.imgur.com/N4VcUeJ.jpg" /></a>
            <div class="info">
              <a href="/profile/albert-pai" class="author">Albert Pai</a>
              <span class="date">January 20th</span>
            </div>
            <button class="btn btn-outline-primary btn-sm pull-xs-right">
              <i class="ion-heart"></i> 32
            </button>
          </div>
          <a href="/article/the-song-you" class="preview-link">
            <h1>The song you won't ever stop singing. No matter how hard you try.</h1>
            <p>This is the description for the post.</p>
            <span>Read more...</span>
            <ul class="tag-list">
              <li class="tag-default tag-pill tag-outline">Music</li>
              <li class="tag-default tag-pill tag-outline">Song</li>
            </ul>
          </a>
        </div>

        <ul class="pagination">
          <li class="page-item active">
            <a class="page-link" href="">1</a>
          </li>
          <li class="page-item">
            <a class="page-link" href="">2</a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>
```

## Лэйаут и стилизация

### Глобальный <head>

Содержит метаданные для страниц (название, описание) и обеспечивает загрузку глобальных таблиц стилей, в том числе шрифтов и иконок.

```html
<head>
  <meta charset="utf-8" />
  <title>Realworld</title>
  <!-- Иконки для использования через css-классы ion-* (ion-heart, ion-compose, ion-edit, ion-gear-a, ion-plus-round, ion-trash-a, ion-close-round) -->
  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/ionicons/2.0.1/css/ionicons.min.css"
  />
  <!-- Шрифты _Source Sans Pro_ и _Lora_ (настройте также фоллбэк на стандартные _sans-serif_ / _serif_) -->
  <link
    rel="stylesheet"
    href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,600,700|Lora:400,700"
  />
  <!-- Глобальные стили (подходящее место для дизайн-токенов, сброса/нормализации элементов и базового адаптива) -->
  <link rel="stylesheet" href="/styles.css" />
</head>
```

### Хедер

Без аутентификации хедер содержит ссылки на главную страницу, страницы логина и регистрации. После аутентификации содержит ссылки на главную страницу, страницу создания новой статьи, страницы настроек и профиля. Активная ссылка должна быть помечена css-классом `active`.

Референс итоговой верстки (без аутентификации):

```html
<nav class="navbar navbar-light">
  <div class="container">
    <a class="navbar-brand" href="/">conduit</a>
    <ul class="nav navbar-nav pull-xs-right">
      <li class="nav-item">
        <!-- Add "active" class when you're on that page" -->
        <a class="nav-link active" href="/">Home</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/login">Sign in</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/register">Sign up</a>
      </li>
    </ul>
  </div>
</nav>
```

Референс итоговой верстки (после аутентификации):

```html
<nav class="navbar navbar-light">
  <div class="container">
    <a class="navbar-brand" href="/">conduit</a>
    <ul class="nav navbar-nav pull-xs-right">
      <li class="nav-item">
        <!-- Add "active" class when you're on that page" -->
        <a class="nav-link active" href="/">Home</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/editor"> <i class="ion-compose"></i>&nbsp;New Article </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/settings"> <i class="ion-gear-a"></i>&nbsp;Settings </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/profile/eric-simons">
          <img src="" class="user-pic" />
          Eric Simons
        </a>
      </li>
    </ul>
  </div>
</nav>
```

Если пользователь не загружал аватарку, отображать вариант по умолчанию (иконку с улыбающимся лицом).

### Футер

Референс итоговой верстки:

```html
<footer>
  <div class="container">
    <a href="/" class="logo-font">conduit</a>
    <span class="attribution">
      An interactive learning project. Code &amp; design licensed under MIT.
    </span>
  </div>
</footer>
```

## RealWorld E2E Test Selectors Contract

This document lists every CSS class, HTML attribute, text label, route, and
interface that the shared e2e tests depend on. Any RealWorld implementation
that wants to use these tests **must** provide all of the selectors below.

---

### Form Inputs (`name` attributes)

Inputs are located via the standard HTML `name` attribute.

| Selector                                     | Page                      |
| -------------------------------------------- | ------------------------- |
| `input[name="username"]`                     | Register, Settings        |
| `input[name="email"]`                        | Login, Register, Settings |
| `input[name="password"]`                     | Login, Register, Settings |
| `input[name="title"]`                        | Editor                    |
| `input[name="description"]`                  | Editor                    |
| `textarea[name="body"]`                      | Editor                    |
| `input[name="image"]`                        | Settings                  |
| `textarea[name="bio"]`                       | Settings                  |
| `input[placeholder="Enter tags"]`            | Editor                    |
| `textarea[placeholder="Write a comment..."]` | Article detail            |

---

### CSS Classes

#### Layout & Navigation

| Class           | Element | Purpose               |
| --------------- | ------- | --------------------- |
| `.navbar`       | `nav`   | Main navigation bar   |
| `.navbar-brand` | `a`     | Logo / site name link |
| `.nav-link`     | `a`     | Navigation tab links  |
| `.banner`       | `div`   | Home page hero banner |
| `.container`    | `div`   | Page width container  |

#### Feed & Articles

| Class                 | Element | Purpose                             |
| --------------------- | ------- | ----------------------------------- |
| `.feed-toggle`        | `div`   | Global Feed / Your Feed tab bar     |
| `.article-preview`    | `div`   | Article card in a feed list         |
| `.article-meta`       | `div`   | Author avatar + name + date         |
| `.article-content`    | `div`   | Rendered article body               |
| `.article-page`       | `div`   | Article detail page wrapper         |
| `.preview-link`       | `a`     | Clickable link wrapping the preview |
| `.author`             | `a`     | Author name in article meta         |
| `.empty-feed-message` | `div`   | "No articles here" placeholder      |

#### Tags

| Class          | Element | Purpose                 |
| -------------- | ------- | ----------------------- |
| `.sidebar`     | `div`   | Home page sidebar       |
| `.tag-list`    | `div`   | Container for tag pills |
| `.tag-default` | `span`  | Base tag class          |
| `.tag-pill`    | `span`  | Pill-shaped tag         |

#### Comments

| Class                 | Element | Purpose                                   |
| --------------------- | ------- | ----------------------------------------- |
| `.card`               | `div`   | Comment card (also wraps `.comment-form`) |
| `.card-block`         | `div`   | Comment text body                         |
| `.comment-form`       | `div`   | Comment input form card                   |
| `.comment-author-img` | `img`   | Commenter's avatar                        |
| `.mod-options`        | `span`  | Delete button container                   |
| `.ion-trash-a`        | `i`     | Delete icon (inside `.mod-options`)       |

Tests select posted comments with `.card:not(.comment-form) .card-block`.

#### Profile

| Class           | Element | Purpose                       |
| --------------- | ------- | ----------------------------- |
| `.profile-page` | `div`   | Profile page wrapper          |
| `.user-info`    | `div`   | Username, bio, avatar section |
| `.user-img`     | `img`   | Large avatar on profile page  |
| `.user-pic`     | `img`   | Small avatar in the navbar    |

#### Pagination

| Class         | Element   | Purpose                        |
| ------------- | --------- | ------------------------------ |
| `.pagination` | `nav/div` | Pagination container           |
| `.page-item`  | `li/div`  | Individual page button wrapper |

#### Buttons

| Class                  | Element  | Purpose                        |
| ---------------------- | -------- | ------------------------------ |
| `.btn-outline-primary` | `button` | Favorite (not yet favorited)   |
| `.btn-primary`         | `button` | Unfavorite (already favorited) |
| `.btn-outline-danger`  | `button` | Destructive action (logout)    |

#### Errors

| Class             | Element | Purpose                     |
| ----------------- | ------- | --------------------------- |
| `.error-messages` | `ul`    | Validation / API error list |

---

### Required Text Content

Buttons and links are located by visible text via `:has-text()`.

#### Buttons

| Text                      | Element  | Context                  |
| ------------------------- | -------- | ------------------------ |
| `Post Comment`            | `button` | Article detail           |
| `Delete Article`          | `button` | Article detail           |
| `Publish Article`         | `button` | Editor                   |
| `Update Settings`         | `button` | Settings                 |
| `Or click here to logout` | `button` | Settings                 |
| `Follow` / `Unfollow`     | `button` | Profile, article meta    |
| `Favorite` / `Unfavorite` | `button` | Article detail           |
| `Favorite Article`        | `button` | Article detail (variant) |

#### Headings & Links

| Text                    | Element      | Context               |
| ----------------------- | ------------ | --------------------- |
| `Sign in`               | `h1`         | Login page heading    |
| `Sign up`               | `h1`         | Register page heading |
| `Global Feed`           | `a.nav-link` | Home feed toggle      |
| `Your Feed`             | `a.nav-link` | Home feed toggle      |
| `Favorited`             | `a`          | Profile tab           |
| `Edit Article`          | `a`          | Article detail        |
| `Edit Profile Settings` | `a`          | Profile page          |
| `Home`                  | `a.nav-link` | Navbar                |

---

### Routes

#### Pages

| Route                          | Page                      |
| ------------------------------ | ------------------------- |
| `/`                            | Home / Global Feed        |
| `/?feed=following`             | Your Feed                 |
| `/?page=N`                     | Paginated feed            |
| `/tag/:tag`                    | Filtered by tag           |
| `/tag/:tag?page=N`             | Paginated tag view        |
| `/login`                       | Login                     |
| `/register`                    | Register                  |
| `/editor`                      | New article               |
| `/editor/:slug`                | Edit article              |
| `/settings`                    | User settings             |
| `/profile/:username`           | User profile              |
| `/profile/:username/favorites` | User's favorited articles |
| `/article/:slug`               | Article detail            |

#### API Endpoints (used in route interception)

| Endpoint                           | Methods          |
| ---------------------------------- | ---------------- |
| `/api/articles*`                   | GET              |
| `/api/articles/:slug`              | GET, PUT, DELETE |
| `/api/articles/:slug/comments`     | GET, POST        |
| `/api/articles/:slug/comments/:id` | DELETE           |
| `/api/articles/:slug/favorite`     | POST, DELETE     |
| `/api/users`                       | POST (register)  |
| `/api/users/login`                 | POST             |
| `/api/user`                        | GET, PUT         |
| `/api/profiles/:username`          | GET              |
| `/api/profiles/:username/follow`   | POST, DELETE     |
| `/api/tags`                        | GET              |

---

### Debug Interface (`window.__conduit_debug__`)

Implementations **must** expose this on `window.__conduit_debug__`:

```typescript
interface ConduitDebug {
  getToken(): string | null;
  getAuthState(): 'authenticated' | 'unauthenticated' | 'unavailable' | 'loading';
  getCurrentUser(): { username: string; email: string; bio: string | null; image: string | null; token: string } | null;
}
```

See `helpers/debug.ts` for the full contract and implementation guide.

---

### LocalStorage

| Key        | Value      | Purpose              |
| ---------- | ---------- | -------------------- |
| `jwtToken` | JWT string | Authentication token |

---

### Default Avatar

When a user's `image` is `null` or empty, the `src` attribute of avatar
images (`.user-img`, `.user-pic`, `.comment-author-img`, `.article-meta img`)
must contain `default-avatar.svg`.

---

### Button State Conventions

- **Favorite**: Uses `.btn-outline-primary` when not favorited, switches to `.btn-primary` when favorited.
- **Follow**: Button text toggles between `Follow {username}` and `Unfollow {username}`.
- **Pagination active**: The current page's `.page-item` has the CSS class `active`.

---

**Активность**

Ашуров 2 2 2 1.5 2 2 1.5
Барбарич 1.5 1.5 2 2
Гаврилов 2 2 1.5 1.5 1.5 2 2 
Ганин 2 2 1.5 1.5 2 2 2
Глушков 1 1 1.5 2 2 1.5 2 
Жуковский 2 2 1.5 1.5 2
Заречный 2 0 1.5 0 2 2 2
Ковалев 0 1 0
Лахтионов 2 2 1.5 1 
Луковников 2 2 2 2 2 2 2
Макаров 2 2 1.5 1.5 2 2 2
Махамаджанов 1 1 1.5 2 2 1.5 2
Пак 2 2 2 2 2 2 2
Пан 2 2 2 1.5 2 2 2
Ревенок 1 1 1.5 1.5 1.5 1.5 1.5
Сергеева 2 1 1.5 1.5 1.5
Шилов 1.5 1.5

---

**Задание (Финальная КТ)**

- логин (форма, валидация по схеме из контракта, мутация с корректными типами из контрактов, провайдер аутентификации с персистентностью через localStorage) - 2 балла;

[Пример из документации](https://tanstack.com/router/latest/docs/how-to/setup-authentication)

- реализовать следующие пути, проверку наличия доступа и интеграцию для получения данных и мутаций согласно спецификации (верстка может быть минимальной, достаточной для проверки получения / отправки данных) - 4 балла:

| Route                          | Page                      |
| ------------------------------ | ------------------------- |
| `/editor`                      | New article               |
| `/settings`                    | User settings             |
| `/profile/:username`           | User profile              |

- реализовать следующие пути, проверку наличия доступа и интеграцию для получения данных и мутаций согласно спецификации (верстка может быть минимальной, достаточной для проверки получения / отправки данных) - 4 балла

| `/tag/:tag`                    | Filtered by tag           |
| `/tag/:tag?page=N`             | Paginated tag view        |
| `/editor/:slug`                | Edit article              |
| `/profile/:username/favorites` | User's favorited articles |
| `/article/:slug`               | Article detail            |