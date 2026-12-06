import {
  sqliteTable,
  text,
  integer,
  real,
  primaryKey,
  uniqueIndex,
  index,
  type AnySQLiteColumn,
} from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash"),
  name: text("name"),
  /** Rôle app : student | teacher | creator (accès dashboard creator) */
  role: text("role", { enum: ["student", "teacher", "creator"] })
    .notNull()
    .default("student"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  /** Matière enseignée (profil enseignant, optionnel). */
  subject: text("subject"),
  /** Nom de l'établissement (profil enseignant, optionnel). */
  schoolName: text("school_name"),
  weeklyGoal: integer("weekly_goal").notNull().default(20),
  plan: text("plan", { enum: ["free", "monthly", "annual"] })
    .notNull()
    .default("free"),
  /** Statut d'abonnement Lexiva (Stripe ou bypass test dev). */
  subscriptionStatus: text("subscription_status", {
    enum: ["inactive", "trialing", "active", "canceled", "past_due"],
  })
    .notNull()
    .default("inactive"),
  /** Client Stripe (cus_…) lié au compte. Null tant qu'aucun Checkout abonnement n'a été ouvert. */
  stripeCustomerId: text("stripe_customer_id").unique(),
  /** Abonnement Stripe courant (sub_…). Conservé après résiliation. */
  stripeSubscriptionId: text("stripe_subscription_id"),
  /** Fin de période Stripe, en secondes Unix. */
  subscriptionCurrentPeriodEnd: integer("subscription_current_period_end"),
  /** event.created du dernier événement Stripe appliqué, en secondes Unix. */
  stripeStatusSyncedAt: integer("stripe_status_synced_at"),
  /** Code de parrainage personnel (partageable, unique, généré une fois). */
  referralCode: text("referral_code").unique(),
  /** Nombre d'amis parrainés via ce code. */
  referralCount: integer("referral_count").notNull().default(0),
  /** Parrain ayant partagé son code à l'inscription (lecture interne). */
  referredByUserId: text("referred_by_user_id").references(
    (): AnySQLiteColumn => users.id
  ),
});

export const wordFamilies = sqliteTable("word_families", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const lists = sqliteTable("lists", {
  id: text("id").primaryKey(),
  familyId: text("family_id")
    .notNull()
    .references(() => wordFamilies.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  source: text("source", { enum: ["manual", "ocr", "pdf", "shop"] }).notNull().default("manual"),
  /** Code langue ISO 639-3 (ex. eng, fra) pour filtrer la bibliothèque par langue. */
  language: text("language"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const words = sqliteTable("words", {
  id: text("id").primaryKey(),
  listId: text("list_id")
    .notNull()
    .references(() => lists.id, { onDelete: "cascade" }),
  term: text("term").notNull(),
  definition: text("definition").notNull(),
  rank: integer("rank").notNull().default(0),
  isExpression: integer("is_expression", { mode: "boolean" }).default(false),
  /** Anciennes colonnes SM-2 conservées pour correspondre à la base de production (ne pas supprimer). */
  easeFactor: real("ease_factor").default(2.5),
  interval: integer("interval").default(1),
  repetitions: integer("repetitions").default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const revisions = sqliteTable("revisions", {
  id: text("id").primaryKey(),
  wordId: text("word_id")
    .notNull()
    .references(() => words.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  success: integer("success", { mode: "boolean" }).notNull(),
  nextReviewAt: integer("next_review_at", { mode: "timestamp" }).notNull(),
  /** SM-2 : facteur de facilité (défaut 2.5) */
  easeFactor: real("ease_factor").default(2.5),
  /** SM-2 : intervalle en jours (défaut 1) */
  interval: integer("interval").default(1),
  /** SM-2 : nombre de répétitions réussies consécutives (défaut 0) */
  repetitions: integer("repetitions").default(0),
  /** SM-2 : qualité 0=oublié, 1=difficile, 2=bien, 3=parfait (nullable) */
  rating: integer("rating"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Statistiques d'une session d'apprentissage (alimente la Synthèse). */
export const revisionSessions = sqliteTable("revision_sessions", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  mode: text("mode", { enum: ["flashcard", "dictee"] }).notNull(),
  /** term_to_def = afficher term, répondre definition ; def_to_term = inverse */
  direction: text("direction", { enum: ["term_to_def", "def_to_term"] }).notNull(),
  /** Code langue ISO (ex. eng, fra) pour filtre Synthèse par langue. */
  language: text("language"),
  startedAt: integer("started_at", { mode: "timestamp" }).notNull(),
  endedAt: integer("ended_at", { mode: "timestamp" }).notNull(),
  durationSeconds: integer("duration_seconds").notNull(),
  wordsSeen: integer("words_seen").notNull().default(0),
  wordsRetained: integer("words_retained").notNull().default(0),
  wordsWritten: integer("words_written").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Résultat d'une session mode Blitz (QCM chronométré). */
export const blitzRuns = sqliteTable(
  "blitz_runs",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    score: integer("score").notNull(),
    correctCount: integer("correct_count").notNull(),
    wrongCount: integer("wrong_count").notNull(),
    maxCombo: integer("max_combo").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [index("blitz_runs_user_id_idx").on(table.userId)],
);

export const gardenProgress = sqliteTable("garden_progress", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
  unlockedZones: text("unlocked_zones", { mode: "json" }).$type<string[]>().default([]),
  plantsCount: integer("plants_count").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Profil utilisateur (informations personnelles). */
export const userProfiles = sqliteTable("user_profiles", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  firstName: text("first_name"),
  lastName: text("last_name"),
  dateOfBirth: text("date_of_birth"),
  city: text("city"),
  phone: text("phone"),
  status: text("status", {
    enum: ["etudiant", "salarie", "independant", "en_formation"],
  }),
  institutionName: text("institution_name"),
  /** Rôle : étudiant (par défaut) ou professeur. */
  role: text("role", { enum: ["etudiant", "professeur"] }),
  onboardingCompleted: integer("onboarding_completed", { mode: "boolean" })
    .notNull()
    .default(false),
  acquisitionSource: text("acquisition_source"),
  streakGoal: integer("streak_goal"),
  institutionCode: text("institution_code"),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Liste d'attente des professeurs intéressés (espace prof à venir). */
export const teacherWaitlist = sqliteTable("teacher_waitlist", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  institution: text("institution"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Classes créées par les professeurs. */
export const classes = sqliteTable("classes", {
  id: text("id").primaryKey(),
  teacherId: text("teacher_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  /** Identifiant court unique pour rejoindre la classe (ex. ABC123). */
  identifier: text("identifier").notNull().unique(),
  title: text("title").notNull(),
  /** Code langue ISO 639-3 (ex. fra, eng). */
  language: text("language"),
  /** Niveau scolaire affiché à la création (ex. 6ème, Terminale). */
  schoolLevel: text("school_level"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Élèves dans une classe (salle d'attente : pending, acceptés : accepted). */
export const classMembers = sqliteTable("class_members", {
  id: text("id").primaryKey(),
  classId: text("class_id")
    .notNull()
    .references(() => classes.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  status: text("status", {
    enum: ["pending", "accepted", "rejected"],
  })
    .notNull()
    .default("pending"),
  joinedAt: integer("joined_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Listes de mots assignées à une classe (mode fantôme = non visibles pour les élèves). */
export const classLists = sqliteTable("class_lists", {
  id: text("id").primaryKey(),
  classId: text("class_id")
    .notNull()
    .references(() => classes.id, { onDelete: "cascade" }),
  listId: text("list_id")
    .notNull()
    .references(() => lists.id, { onDelete: "cascade" }),
  /** false = fantôme (invisible pour élèves), true = visible. */
  isVisible: integer("is_visible", { mode: "boolean" }).notNull().default(false),
  orderIndex: integer("order_index").notNull().default(0),
  addedAt: integer("added_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  /**
   * visible_from et due_date ne sont pas sur Turso.
   * Ne pas les déclarer ici : un select() Drizzle les lirait et l'assignation
   * répondrait 500. Échéance et acceptation automatique : seulement après accord.
   */
});

/** Préférences utilisateur (avatar Synthèse, langue enrichie, etc.). */
export const userPreferences = sqliteTable("user_preferences", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  /** Type d'avatar : arbre, phénix, koala. */
  avatarType: text("avatar_type", { enum: ["arbre", "phenix", "koala"] })
    .notNull()
    .default("arbre"),
  /** Langue que l'utilisateur souhaite enrichir (ISO 639-3). Null = pas encore choisi (onboarding Bibliothèque). */
  preferredLanguage: text("preferred_language"),
  /** Deuxième langue à enrichir (optionnel). Conservé pour rétrocompat. */
  preferredLanguage2: text("preferred_language_2"),
  /** Liste des langues à enrichir (JSON array de codes ISO 639-3). Prioritaire si présent. */
  preferredLanguages: text("preferred_languages"),
  /** Thème d'affichage : light (défaut) ou dark. */
  themePreference: text("theme_preference", { enum: ["light", "dark"] }),
  /** Préférences de rappels (JSON ReminderSettings). UI uniquement — pas d'envoi automatique. */
  reminderSettings: text("reminder_settings"),
  /** Sons de feedback lors de l'évaluation (dictée / flashcards). Défaut : activé. */
  feedbackSoundsEnabled: integer("feedback_sounds_enabled", { mode: "boolean" })
    .notNull()
    .default(true),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Notifications utilisateur. */
export const notifications = sqliteTable("notifications", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  message: text("message").notNull(),
  read: integer("read", { mode: "boolean" }).notNull().default(false),
  link: text("link"),
  /** ID du feedback lié (ex. pour feedback_resolved) */
  feedbackId: text("feedback_id"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Retours utilisateur (bugs, idées, questions). */
export const feedbacks = sqliteTable("feedbacks", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  type: text("type", { enum: ["bug", "idee", "question"] }).notNull().default("question"),
  description: text("description").notNull(),
  page: text("page"),
  status: text("status", { enum: ["pending", "in_progress", "done"] })
    .notNull()
    .default("pending"),
  /** Satisfaction utilisateur après traitement (feedback_resolved). */
  satisfaction: text("satisfaction", { enum: ["up", "down"] }),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/**
 * Contexte enrichi d'un retour (appareil, navigateur). Table annexe : Océane lance le SQL
 * dans src/lib/feedback-meta-sql.ts. Les retours sans ligne restent valides.
 */
export const feedbackMeta = sqliteTable(
  "feedback_meta",
  {
    id: text("id").primaryKey(),
    feedbackId: text("feedback_id")
      .notNull()
      .references(() => feedbacks.id, { onDelete: "cascade" }),
    type: text("type", { enum: ["bug", "idee", "question"] }).notNull(),
    page: text("page"),
    device: text("device", { enum: ["mobile", "tablette", "ordinateur"] }),
    browser: text("browser"),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [uniqueIndex("feedback_meta_feedback_id_unique").on(table.feedbackId)],
);

/** Tokens de réinitialisation de mot de passe. */
export const passwordResetTokens = sqliteTable("password_reset_tokens", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  token: text("token").notNull().unique(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  usedAt: integer("used_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Astuces mnémotechniques personnelles associées à un mot. */
export const memoTips = sqliteTable("memo_tips", {
  id: text("id").primaryKey(),
  wordId: text("word_id")
    .notNull()
    .references(() => words.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  tip: text("tip").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const shopPacks = sqliteTable("shop_packs", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  description: text("description").notNull(),
  emoji: text("emoji").notNull().default("📦"),
  wordCount: integer("word_count").notNull().default(60),
  expressionCount: integer("expression_count").notNull().default(20),
  price: integer("price").notNull().default(400),
  /**
   * Inutilisée par la boutique et par le paiement. Ne pas s'en servir.
   * Le lot « 4 packs d'une même langue = 10 € » n'est pas une ligne `type = bundle` :
   * son prix est `SHOP_LOT_PRICE_CENTS` dans `src/lib/shop-price.ts`.
   * Le défaut 1600 (16 €) ne correspond à aucune offre.
   * Pour supprimer la colonne : accord d'Océane, puis `npx drizzle-kit push` lancé par elle.
   * Pas d'ALTER TABLE manuel, et pas de push depuis un agent.
   */
  bundlePrice: integer("bundle_price").notNull().default(1600),
  /** `bundle` n'est pas une offre en vente. Les listes actives restent `thematique`. */
  type: text("type", { enum: ["thematique", "bundle"] }).notNull().default("thematique"),
  language: text("language").notNull().default("eng"),
  level: text("level").notNull().default(""),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  stripeProductId: text("stripe_product_id"),
  stripePriceId: text("stripe_price_id"),
  wordsJson: text("words_json"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const userPurchases = sqliteTable("user_purchases", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  packId: text("pack_id")
    .notNull()
    .references(() => shopPacks.id, { onDelete: "cascade" }),
  stripeSessionId: text("stripe_session_id"),
  stripePaymentId: text("stripe_payment_id"),
  amountPaid: integer("amount_paid").notNull(),
  purchasedAt: integer("purchased_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/**
 * Motif laissé au moment d'une résiliation.
 * Une ligne par abonnement : (user_id, subscription_started_at).
 * `reason` reste null si le départ n'est pas passé par la fenêtre
 * (portail Stripe, impayé, fin de période).
 * Le push est manuel : `npx drizzle-kit push`, à lancer par Océane.
 */
export const cancellationFeedback = sqliteTable(
  "cancellation_feedback",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    reason: text("reason", {
      enum: [
        "too_expensive",
        "exam_passed",
        "not_used_enough",
        "missing_feature",
        "technical_issue",
        "other",
      ],
    }),
    comment: text("comment"),
    /** monthly = mensuel, annual = annuel, trial = essai. */
    plan: text("plan", { enum: ["monthly", "annual", "trial"] }).notNull(),
    subscriptionStartedAt: integer("subscription_started_at", { mode: "timestamp" }).notNull(),
    cancelledAt: integer("cancelled_at", { mode: "timestamp" }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    uniqueIndex("cancellation_feedback_user_start_unique").on(
      table.userId,
      table.subscriptionStartedAt,
    ),
  ],
);

/**
 * Codes promo créateur. `value` est un entier : pourcentage, centimes,
 * nombre de mois offerts, ou nombre de jours d'essai.
 * `ends_at` et `created_at` sont des secondes Unix (mode timestamp Drizzle).
 * Le SQL de création est dans src/lib/promo-codes-sql.ts : Océane le lance,
 * sans drizzle-kit push.
 */
export const promoCodes = sqliteTable(
  "promo_codes",
  {
    id: text("id").primaryKey(),
    code: text("code").notNull(),
    benefitType: text("benefit_type", {
      enum: ["percent", "fixed_amount", "free_months", "extended_trial"],
    }).notNull(),
    value: integer("value").notNull(),
    institution: text("institution"),
    /** Null = nombre d'utilisations illimité. */
    maxUses: integer("max_uses"),
    endsAt: integer("ends_at", { mode: "timestamp" }),
    appliesMonthly: integer("applies_monthly", { mode: "boolean" }).notNull(),
    appliesAnnual: integer("applies_annual", { mode: "boolean" }).notNull(),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    stripeCouponId: text("stripe_coupon_id"),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [uniqueIndex("promo_codes_code_unique").on(table.code)],
);

/** Un élève ne peut utiliser un même code qu'une fois. */
export const promoCodeRedemptions = sqliteTable(
  "promo_code_redemptions",
  {
    id: text("id").primaryKey(),
    promoCodeId: text("promo_code_id")
      .notNull()
      .references(() => promoCodes.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    redeemedAt: integer("redeemed_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    uniqueIndex("promo_code_redemptions_code_user_unique").on(
      table.promoCodeId,
      table.userId,
    ),
  ],
);

/**
 * Annonces affichées en bannière aux élèves.
 * `starts_at`, `ends_at` et `created_at` sont des secondes Unix.
 * `dismissible` : 1 = l'élève peut fermer, 0 = la bannière reste.
 * Le SQL de création est dans src/lib/announcements-sql.ts : Océane le lance,
 * sans drizzle-kit push.
 */
export const announcements = sqliteTable("announcements", {
  id: text("id").primaryKey(),
  type: text("type", { enum: ["news", "info", "important"] }).notNull(),
  message: text("message").notNull(),
  linkLabel: text("link_label"),
  linkUrl: text("link_url"),
  audience: text("audience", {
    enum: ["all", "trial", "subscribers", "language"],
  }).notNull(),
  /** Code ISO 639-3, requis quand audience = language. */
  languageCode: text("language_code"),
  startsAt: integer("starts_at", { mode: "timestamp" }),
  endsAt: integer("ends_at", { mode: "timestamp" }),
  dismissible: integer("dismissible", { mode: "boolean" }).notNull().default(true),
  status: text("status", { enum: ["draft", "published"] }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Fermeture d'une annonce par un élève, valable sur tous ses appareils. */
export const announcementDismissals = sqliteTable(
  "announcement_dismissals",
  {
    id: text("id").primaryKey(),
    announcementId: text("announcement_id")
      .notNull()
      .references(() => announcements.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    dismissedAt: integer("dismissed_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    uniqueIndex("announcement_dismissals_announcement_user_unique").on(
      table.announcementId,
      table.userId,
    ),
  ],
);

/**
 * Journal des erreurs serveur (santé technique créateur).
 * Le SQL de création est dans src/lib/tech-health-sql.ts : Océane le lance,
 * sans drizzle-kit push.
 */
export const errorEvents = sqliteTable(
  "error_events",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    fingerprint: text("fingerprint").notNull(),
    source: text("source", {
      enum: ["api", "page", "webhook", "ai", "email", "other"],
    }).notNull(),
    route: text("route").notNull(),
    method: text("method"),
    message: text("message").notNull(),
    statusCode: integer("status_code"),
    occurrences: integer("occurrences").notNull().default(1),
    firstSeenAt: integer("first_seen_at", { mode: "timestamp" }).notNull(),
    lastSeenAt: integer("last_seen_at", { mode: "timestamp" }).notNull(),
    reviewStatus: text("review_status", {
      enum: ["new", "to_check", "fixed"],
    })
      .notNull()
      .default("new"),
    lastUserId: text("last_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [uniqueIndex("error_events_fingerprint_unique").on(table.fingerprint)],
);

export type ErrorEventSource = (typeof errorEvents.$inferSelect)["source"];

/**
 * Journal des envois d'e-mails (succès et échecs).
 * Index sur created_at pour les agrégats 7 jours.
 */
export const emailEvents = sqliteTable(
  "email_events",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    toEmail: text("to_email").notNull(),
    type: text("type", {
      enum: [
        "password_reset",
        "review_reminder",
        "streak_alert",
        "weekly_summary",
        "other",
      ],
    }).notNull(),
    status: text("status", { enum: ["sent", "failed"] }).notNull(),
    error: text("error"),
    providerId: text("provider_id"),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [index("email_events_created_at_idx").on(table.createdAt)],
);

export type EmailEventType = (typeof emailEvents.$inferSelect)["type"];

/**
 * Coût des appels IA (Claude, et le repli gpt-4o).
 * Aucun texte d'élève : seulement le modèle, les tokens et un coût estimé.
 * Le SQL est dans src/lib/usage-events-sql.ts : Océane le lance, sans drizzle-kit push.
 */
export const aiUsageEvents = sqliteTable(
  "ai_usage_events",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    feature: text("feature", {
      enum: ["ocr_photo", "ocr_pdf", "translate", "segment", "other"],
    }).notNull(),
    model: text("model").notNull(),
    inputTokens: integer("input_tokens"),
    outputTokens: integer("output_tokens"),
    estimatedCostMicroUsd: integer("estimated_cost_micro_usd"),
    status: text("status", { enum: ["ok", "error"] }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("ai_usage_events_created_at_idx").on(table.createdAt),
    index("ai_usage_events_user_created_idx").on(table.userId, table.createdAt),
  ],
);

/**
 * Événements produit qui ne se déduisent pas des tables métier.
 * `props` est un JSON court (500 caractères au plus), sans contenu d'élève.
 * Le SQL est dans src/lib/usage-events-sql.ts : Océane le lance, sans drizzle-kit push.
 */
export const productEvents = sqliteTable(
  "product_events",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    name: text("name").notNull(),
    props: text("props"),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("product_events_name_created_idx").on(table.name, table.createdAt),
    index("product_events_user_created_idx").on(table.userId, table.createdAt),
  ],
);

export type AiUsageFeature = (typeof aiUsageEvents.$inferSelect)["feature"];
export type AiUsageStatus = (typeof aiUsageEvents.$inferSelect)["status"];
export type AiUsageEvent = typeof aiUsageEvents.$inferSelect;
export type ProductEvent = typeof productEvents.$inferSelect;

export type MemoTip = typeof memoTips.$inferSelect;

export type User = typeof users.$inferSelect;
export type UserProfile = typeof userProfiles.$inferSelect;
export type TeacherWaitlist = typeof teacherWaitlist.$inferSelect;
export type NewTeacherWaitlist = typeof teacherWaitlist.$inferInsert;
export type Class = typeof classes.$inferSelect;
export type ClassMember = typeof classMembers.$inferSelect;
export type ClassList = typeof classLists.$inferSelect;
export type WordFamily = typeof wordFamilies.$inferSelect;
export type List = typeof lists.$inferSelect;
export type Word = typeof words.$inferSelect;
export type Revision = typeof revisions.$inferSelect;
export type RevisionSession = typeof revisionSessions.$inferSelect;
export type BlitzRun = typeof blitzRuns.$inferSelect;
export type NewBlitzRun = typeof blitzRuns.$inferInsert;
export type GardenProgress = typeof gardenProgress.$inferSelect;
export type UserPreferences = typeof userPreferences.$inferSelect;
export type Feedback = typeof feedbacks.$inferSelect;
export type FeedbackMeta = typeof feedbackMeta.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
export type PasswordResetToken = typeof passwordResetTokens.$inferSelect;
export type ShopPack = typeof shopPacks.$inferSelect;
export type NewShopPack = typeof shopPacks.$inferInsert;
export type UserPurchase = typeof userPurchases.$inferSelect;
export type NewUserPurchase = typeof userPurchases.$inferInsert;
export type CancellationFeedback = typeof cancellationFeedback.$inferSelect;
export type NewCancellationFeedback = typeof cancellationFeedback.$inferInsert;
export type PromoCode = typeof promoCodes.$inferSelect;
export type NewPromoCode = typeof promoCodes.$inferInsert;
export type PromoCodeRedemption = typeof promoCodeRedemptions.$inferSelect;
export type Announcement = typeof announcements.$inferSelect;
export type NewAnnouncement = typeof announcements.$inferInsert;
export type AnnouncementDismissal = typeof announcementDismissals.$inferSelect;
export type ErrorEvent = typeof errorEvents.$inferSelect;
export type EmailEvent = typeof emailEvents.$inferSelect;
