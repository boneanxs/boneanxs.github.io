CREATE TABLE likes (
    post TEXT NOT NULL,
    visitor TEXT NOT NULL,
    PRIMARY KEY (post, visitor)
) WITHOUT ROWID;
