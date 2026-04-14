-- 添加唯一性约束到 articles 表
-- 防止未来出现重复的文章

-- 添加 title_zh 唯一性约束
ALTER TABLE articles ADD UNIQUE INDEX idx_title_zh_unique (title_zh);

-- 添加 title_en 唯一性约束
ALTER TABLE articles ADD UNIQUE INDEX idx_title_en_unique (title_en);

-- 显示结果
SHOW INDEX FROM articles WHERE Key_name LIKE '%title%';
