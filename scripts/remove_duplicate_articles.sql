-- 删除重复的文章，保留每组中 ID 最小的文章
-- 基于 title_zh 字段去重

-- 步骤 1: 创建临时表存储需要保留的文章 ID
CREATE TEMPORARY TABLE articles_to_keep AS
SELECT MIN(id) as id
FROM articles
WHERE title_zh IS NOT NULL
GROUP BY title_zh;

-- 步骤 2: 删除重复的文章（不在保留列表中的）
DELETE FROM articles
WHERE title_zh IS NOT NULL
AND id NOT IN (SELECT id FROM articles_to_keep);

-- 步骤 3: 删除临时表
DROP TEMPORARY TABLE IF EXISTS articles_to_keep;

-- 步骤 4: 显示清理后的统计信息
SELECT 
    COUNT(*) as total_articles,
    COUNT(DISTINCT title_zh) as unique_titles,
    COUNT(*) - COUNT(DISTINCT title_zh) as duplicates_removed
FROM articles
WHERE title_zh IS NOT NULL;
