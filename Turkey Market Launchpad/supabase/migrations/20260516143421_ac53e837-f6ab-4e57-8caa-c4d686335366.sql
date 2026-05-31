
CREATE TABLE public.posts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content TEXT NOT NULL,
  image TEXT,
  description TEXT,
  category TEXT
);

ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Posts are viewable by everyone"
  ON public.posts FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert posts"
  ON public.posts FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update posts"
  ON public.posts FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete posts"
  ON public.posts FOR DELETE
  USING (true);

CREATE INDEX idx_posts_slug ON public.posts(slug);
CREATE INDEX idx_posts_created_at ON public.posts(created_at DESC);
