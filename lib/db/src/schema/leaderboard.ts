import { pgTable, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const leaderboardTable = pgTable("leaderboard", {
  username: text("username").primaryKey(),
  scoreBeginner: integer("score_beginner").notNull().default(0),
  scoreIntermediate: integer("score_intermediate").notNull().default(0),
  scoreAdvanced: integer("score_advanced").notNull().default(0),
  timeBeginner: integer("time_beginner").notNull().default(0),
  timeIntermediate: integer("time_intermediate").notNull().default(0),
  timeAdvanced: integer("time_advanced").notNull().default(0),
  totalScore: integer("total_score").notNull().default(0),
  totalTime: integer("total_time").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertLeaderboardSchema = createInsertSchema(leaderboardTable);
export type InsertLeaderboard = z.infer<typeof insertLeaderboardSchema>;
export type Leaderboard = typeof leaderboardTable.$inferSelect;
