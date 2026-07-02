# replit-lovable-web

Lovable web app repo for the cross-platform sync MVP.

This repo is the **source** side of web → mobile sync:

- `contracts/schema.sql` is the shared data model contract
- GitHub push webhooks on `main` trigger the sync agent
- Connect this app to your Supabase project in Lovable

## GitHub slug

```
robinfintz/replit-lovable-web
```

## Next steps

1. Import or rebuild your Lovable app in this repo
2. Keep `contracts/schema.sql` updated when the schema changes
3. Register the sync-agent webhook on this repo (push events → `main` only)
