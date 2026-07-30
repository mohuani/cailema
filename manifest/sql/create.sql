-- 裁了吗 数据库初始化脚本 (PostgreSQL)

-- 用户表
CREATE TABLE IF NOT EXISTS "user" (
    id          BIGSERIAL PRIMARY KEY,
    username    VARCHAR(64) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    nickname    VARCHAR(64) NOT NULL DEFAULT '',
    avatar      VARCHAR(512) DEFAULT '',
    bio         VARCHAR(512) DEFAULT '',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at  TIMESTAMP DEFAULT NULL
);

COMMENT ON TABLE "user" IS '用户表';
COMMENT ON COLUMN "user".id IS '用户ID';
COMMENT ON COLUMN "user".username IS '登录名';
COMMENT ON COLUMN "user".password IS '密码(bcrypt)';
COMMENT ON COLUMN "user".nickname IS '昵称';
COMMENT ON COLUMN "user".avatar IS '头像URL';
COMMENT ON COLUMN "user".bio IS '个人简介';

-- 帖子表
CREATE TABLE IF NOT EXISTS post (
    id           BIGSERIAL PRIMARY KEY,
    title        VARCHAR(255) NOT NULL,
    content      TEXT NOT NULL DEFAULT '',
    category     VARCHAR(32) NOT NULL DEFAULT 'story',
    is_anonymous SMALLINT NOT NULL DEFAULT 0,
    author_id    BIGINT NOT NULL,
    view_count   INT NOT NULL DEFAULT 0,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at   TIMESTAMP DEFAULT NULL
);

CREATE INDEX idx_post_category ON post(category);
CREATE INDEX idx_post_author ON post(author_id);
CREATE INDEX idx_post_created ON post(created_at DESC);

COMMENT ON TABLE post IS '帖子表';
COMMENT ON COLUMN post.category IS '分类: story/rights/emotion/offer/gossip/question';
COMMENT ON COLUMN post.is_anonymous IS '是否匿名: 0否 1是';

-- 评论表
CREATE TABLE IF NOT EXISTS comment (
    id           BIGSERIAL PRIMARY KEY,
    content      TEXT NOT NULL DEFAULT '',
    post_id      BIGINT NOT NULL,
    author_id    BIGINT NOT NULL,
    is_anonymous SMALLINT NOT NULL DEFAULT 0,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at   TIMESTAMP DEFAULT NULL
);

CREATE INDEX idx_comment_post ON comment(post_id);
CREATE INDEX idx_comment_author ON comment(author_id);

COMMENT ON TABLE comment IS '评论表';

-- 情绪反应表
CREATE TABLE IF NOT EXISTS reaction (
    id         BIGSERIAL PRIMARY KEY,
    post_id    BIGINT NOT NULL,
    user_id    BIGINT NOT NULL,
    type       VARCHAR(32) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(post_id, user_id, type)
);

CREATE INDEX idx_reaction_post ON reaction(post_id);

COMMENT ON TABLE reaction IS '情绪反应表';
COMMENT ON COLUMN reaction.type IS '反应类型: hug/cheer/same/congrats/save/respect';
