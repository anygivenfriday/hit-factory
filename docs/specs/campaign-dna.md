### Campaign DNA

**Overview**

Campaign DNA is a standardized client profile that captures the "genetic code" of what works for each artist/label. This becomes the foundation for all Hit Factory optimization.

**DNA Structure**

```json
{
  "client_id": "string",
  "client_name": "string",
  "dna_version": "1.0.0",
  "created_at": "timestamp",
  "profile": {
    "type": "artist|label|distributor",
    "genre_primary": "string",
    "genre_secondary": ["array"],
    "target_demographics": {
      "age_range": "string",
      "geography": ["array"],
      "interests": ["array"]
    },
    "fan_count": number
  },
  "historical_performance": {
    "total_campaigns": number,
    "avg_cpe": number,
    "viral_coefficient": number,
    "performance_by_platform": {}
  },
  "content_fingerprint": {
    "top_performing_themes": ["array"],
    "creator_tier_performance": {}
  },
  "campaign_preferences": {
    "preferred_budget_range": {"min": number, "max": number},
    "creator_count_preference": number
  },
  "predictive_insights": {
    "high_potential_genres": [{"genre": "string", "confidence": number}],
    "recommended_creator_mix": {"micro": 0.6, "macro": 0.35, "mega": 0.05}
  },
  "playbook": {
    "what_works": ["array"],
    "what_avoid": ["array"],
    "optimal_timing": {"best_day": "", "best_hours": [number]}
  },
  "learning_log": [
    {
      "campaign_id": "string",
      "date": "timestamp",
      "key_learnings": ["array"],
      "actionable_changes": ["array"]
    }
  ]
}
```

**Data Sources:**
1. Historical campaign performance (500+ campaigns)
2. Platform analytics (TikTok, YouTube, Instagram)
3. Creator performance data
4. Client feedback and survey data

**Usage:**
- Pre-campaign planning and strategy
- Real-time optimization during campaigns
- Post-campaign reporting and learning
- Future campaign predictions

---

*Version: 1.0 - May 2026*
