import { relations } from 'drizzle-orm';
import {
  boolean,
  doublePrecision,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name'),
  photoUrl: text('photo_url'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const impactLogs = pgTable('impact_logs', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  foodType: text('food_type').notNull(),
  quantityText: text('quantity_text').notNull(),
  weightKg: doublePrecision('weight_kg').notNull(),
  peopleFed: integer('people_fed').notNull(),
  waterSaved: text('water_saved').notNull(),
  environmentalImpact: text('environmental_impact').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const donations = pgTable('donations', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  category: text('category').notNull(), // 'human' | 'animal'
  foodType: text('food_type').notNull(),
  quantityText: text('quantity_text').notNull(),
  weightKg: doublePrecision('weight_kg').notNull().default(0),
  condition: text('condition'),
  location: text('location'),
  peopleFed: integer('people_fed').notNull().default(0),
  pickupRequested: boolean('pickup_requested').notNull().default(false),
  pickupStatus: text('pickup_status').notNull().default('none'), // 'none' | 'pending' | 'scheduled' | 'completed'
  pickupWindow: text('pickup_window'),
  assignedShelter: text('assigned_shelter'),
  linkedImpactLogId: integer('linked_impact_log_id').references(() => impactLogs.id, {
    onDelete: 'set null',
  }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const stories = pgTable('stories', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'set null' }),
  authorName: text('author_name').notNull(),
  type: text('type').notNull(),
  content: text('content').notNull(),
  location: text('location').notNull(),
  impact: text('impact').notNull(),
  likesCount: integer('likes_count').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const storyLikes = pgTable(
  'story_likes',
  {
    id: serial('id').primaryKey(),
    storyId: integer('story_id')
      .references(() => stories.id, { onDelete: 'cascade' })
      .notNull(),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('story_likes_story_user_idx').on(table.storyId, table.userId)]
);

export const storyReplies = pgTable('story_replies', {
  id: serial('id').primaryKey(),
  storyId: integer('story_id')
    .references(() => stories.id, { onDelete: 'cascade' })
    .notNull(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  authorName: text('author_name').notNull(),
  content: text('content').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const aiRateEvents = pgTable(
  'ai_rate_events',
  {
    id: serial('id').primaryKey(),
    bucketKey: text('bucket_key').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [index('ai_rate_events_bucket_created_idx').on(table.bucketKey, table.createdAt)]
);

export const usersRelations = relations(users, ({ many }) => ({
  impactLogs: many(impactLogs),
  donations: many(donations),
  stories: many(stories),
  storyLikes: many(storyLikes),
  storyReplies: many(storyReplies),
}));

export const impactLogsRelations = relations(impactLogs, ({ one }) => ({
  user: one(users, {
    fields: [impactLogs.userId],
    references: [users.id],
  }),
}));

export const donationsRelations = relations(donations, ({ one }) => ({
  user: one(users, {
    fields: [donations.userId],
    references: [users.id],
  }),
}));

export const storiesRelations = relations(stories, ({ one, many }) => ({
  author: one(users, {
    fields: [stories.userId],
    references: [users.id],
  }),
  likes: many(storyLikes),
  replies: many(storyReplies),
}));

export const storyLikesRelations = relations(storyLikes, ({ one }) => ({
  story: one(stories, {
    fields: [storyLikes.storyId],
    references: [stories.id],
  }),
  user: one(users, {
    fields: [storyLikes.userId],
    references: [users.id],
  }),
}));

export const storyRepliesRelations = relations(storyReplies, ({ one }) => ({
  story: one(stories, {
    fields: [storyReplies.storyId],
    references: [stories.id],
  }),
  user: one(users, {
    fields: [storyReplies.userId],
    references: [users.id],
  }),
}));
