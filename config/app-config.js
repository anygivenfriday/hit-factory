module.exports = {
  // API Configuration for trend scrapers
  tiktok: {
    api_key: process.env.TIKTOK_SCRAPER_API_KEY || 'default_key',
    rate_limit: 100,
    endpoints: {
      trending_sounds: '/api/trending-sounds',
      trending_hashtags: '/api/trending-hashtags',
      creator_growth: '/api/creator-growth'
    }
  },
  
  youtube: {
    api_key: process.env.YOUTUBE_API_KEY || '',
    rate_limit: 2000,
    search_endpoints: {
      trending_music: '/videos?chart=mostPopular&regionCode=US&categoryId=10',
      new_releases: '/search?q=new+music+releases&type=video'
    }
  },
  
  instagram: {
    access_token: process.env.INSTAGRAM_API_KEY || '',
    rate_limit: 200,
    endpoints: {
      trending_reels: '/trending/top',
      trending_hashtags: '/hashtags/popular'
    }
  },
  
  // AI demo generation
  sui: {
    suno_api_key: process.env.SUNO_API_KEY || '',
    udio_api_key: process.env.UDIO_API_KEY || '',
    default_params: {
      duration_seconds: 30,
      temp: 0.7,
      top_p: 0.9
    }
  },
  
  // Database configuration
  database: {
    url: process.env.DATABASE_URL || 'postgresql://localhost:5432/hit_factory',
    supabase_url: process.env.SUPABASE_URL || '',
    supabase_key: process.env.SUPABASE_KEY || ''
  },
  
  // Campaign data
  campaigns: {
    google_sheets: {
      client_email: process.env.GOOGLE_SHEETS_CLIENT_EMAIL || '',
      private_key: process.env.GOOGLE_PRIVATE_KEY || '',
      spreadsheet_id: process.env.CAMPAIGN_DATA_SHEET_ID || ''
    }
  },
  
  // Logging
  logging: {
    level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    format: 'combined'
  },
  
  // System
  system: {
    port: process.env.PORT || 3000,
    node_env: process.env.NODE_ENV || 'development'
  }
};
