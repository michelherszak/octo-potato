declare namespace Cloudflare {
  interface Env {
    PUBLISH_TOKEN?: string;
    ACCOUNT_SECRET?: string;
    RESEND_API_KEY?: string;
    EMAIL_FROM?: string;
    EMAIL_DAILY_LIMIT?: string;
    EMAIL_SIGNUP_ENABLED?: string;
    EMAIL_UPDATES_ENABLED?: string;
    SITE_URL?: string;
    SITE_INDEXABLE?: string;
    SITE_CLOSED?: string;
    ADMIN_EMAILS?: string;
    SUPABASE_URL?: string;
    SUPABASE_PUBLISHABLE_KEY?: string;
    SUPABASE_SERVICE_ROLE_KEY?: string;
    CLOUDFLARE_ANALYTICS_TOKEN?: string;
    CLOUDFLARE_ACCOUNT_ID?: string;
    DB?: D1Database;
    TRAFFIC?: AnalyticsEngineDataset;
    BUCKET?: R2Bucket;
  }
}
