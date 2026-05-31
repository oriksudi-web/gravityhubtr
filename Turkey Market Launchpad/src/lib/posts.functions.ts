import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const ADMIN_PASSWORD_FALLBACK = "Turkey2026";

function checkPassword(pw: string) {
  const expected = process.env.ADMIN_PASSWORD || ADMIN_PASSWORD_FALLBACK;
  if (pw !== expected) {
    throw new Error("Invalid admin password");
  }
}

const PostInput = z.object({
  password: z.string().min(1),
  title: z.string().min(1).max(300),
  slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens"),
  category: z.string().max(100).optional().nullable(),
  image: z.string().url().max(2000).optional().nullable().or(z.literal("")),
  description: z.string().max(500).optional().nullable(),
  content: z.string().min(1),
});

const PostUpdateInput = PostInput.extend({ id: z.string().uuid() });

export const verifyAdminPassword = createServerFn({ method: "POST" })
  .inputValidator((input) => z.object({ password: z.string().min(1) }).parse(input))
  .handler(async ({ data }) => {
    const expected = process.env.ADMIN_PASSWORD || ADMIN_PASSWORD_FALLBACK;
    return { ok: data.password === expected };
  });

export const createPost = createServerFn({ method: "POST" })
  .inputValidator((input) => PostInput.parse(input))
  .handler(async ({ data }) => {
    checkPassword(data.password);
    const { password: _pw, ...row } = data;
    const { data: post, error } = await supabaseAdmin
      .from("posts")
      .insert({
        title: row.title,
        slug: row.slug,
        category: row.category || null,
        image: row.image || null,
        description: row.description || null,
        content: row.content,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return { id: post.id, slug: post.slug };
  });

export const listAdminPosts = createServerFn({ method: "POST" })
  .inputValidator((input) => z.object({ password: z.string().min(1) }).parse(input))
  .handler(async ({ data }) => {
    checkPassword(data.password);
    const { data: posts, error } = await supabaseAdmin
      .from("posts")
      .select("id, title, slug, category, created_at")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return { posts: posts ?? [] };
  });

export const getAdminPost = createServerFn({ method: "POST" })
  .inputValidator((input) => z.object({ password: z.string().min(1), id: z.string().uuid() }).parse(input))
  .handler(async ({ data }) => {
    checkPassword(data.password);
    const { data: post, error } = await supabaseAdmin
      .from("posts")
      .select("id, title, slug, category, image, description, content, created_at")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!post) throw new Error("Post not found");
    return { post };
  });

export const updatePost = createServerFn({ method: "POST" })
  .inputValidator((input) => PostUpdateInput.parse(input))
  .handler(async ({ data }) => {
    checkPassword(data.password);
    const { error } = await supabaseAdmin
      .from("posts")
      .update({
        title: data.title,
        slug: data.slug,
        category: data.category || null,
        image: data.image || null,
        description: data.description || null,
        content: data.content,
      })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deletePost = createServerFn({ method: "POST" })
  .inputValidator((input) => z.object({ password: z.string().min(1), id: z.string().uuid() }).parse(input))
  .handler(async ({ data }) => {
    checkPassword(data.password);
    const { error } = await supabaseAdmin.from("posts").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const listPublicPosts = createServerFn({ method: "GET" })
  .handler(async () => {
    const { data, error } = await supabaseAdmin
      .from("posts")
      .select("id, title, slug, category, image, description, created_at")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return { posts: data ?? [] };
  });

export const getPublicPost = createServerFn({ method: "GET" })
  .inputValidator((input) => z.object({ slug: z.string().min(1).max(200) }).parse(input))
  .handler(async ({ data }) => {
    const { data: post, error } = await supabaseAdmin
      .from("posts")
      .select("id, title, slug, category, image, description, content, created_at")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return { post };
  });