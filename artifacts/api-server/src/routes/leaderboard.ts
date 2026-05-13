import { Router, type IRouter } from "express";
import { sql } from "drizzle-orm";
import { db, leaderboardTable } from "@workspace/db";
import {
  GetLeaderboardResponse,
  UpsertLeaderboardEntryBody,
  UpsertLeaderboardEntryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/leaderboard", async (req, res): Promise<void> => {
  const entries = await db.select().from(leaderboardTable);

  const sorted = entries
    .sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      if (a.totalTime > 0 && b.totalTime > 0) return a.totalTime - b.totalTime;
      if (a.totalTime > 0) return -1;
      if (b.totalTime > 0) return 1;
      return 0;
    })
    .map(e => ({ ...e, updatedAt: e.updatedAt?.toISOString() ?? null }));

  res.json(GetLeaderboardResponse.parse(sorted));
});

router.post("/leaderboard", async (req, res): Promise<void> => {
  const parsed = UpsertLeaderboardEntryBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid leaderboard entry");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const {
    username,
    scoreBeginner,
    scoreIntermediate,
    scoreAdvanced,
    timeBeginner,
    timeIntermediate,
    timeAdvanced,
    totalScore,
    totalTime,
  } = parsed.data;

  const [entry] = await db
    .insert(leaderboardTable)
    .values({
      username,
      scoreBeginner,
      scoreIntermediate,
      scoreAdvanced,
      timeBeginner,
      timeIntermediate,
      timeAdvanced,
      totalScore,
      totalTime,
    })
    .onConflictDoUpdate({
      target: leaderboardTable.username,
      set: {
        scoreBeginner: sql`GREATEST(leaderboard.score_beginner, ${scoreBeginner})`,
        scoreIntermediate: sql`GREATEST(leaderboard.score_intermediate, ${scoreIntermediate})`,
        scoreAdvanced: sql`GREATEST(leaderboard.score_advanced, ${scoreAdvanced})`,
        timeBeginner,
        timeIntermediate,
        timeAdvanced,
        totalScore: sql`GREATEST(leaderboard.total_score, ${totalScore})`,
        totalTime,
        updatedAt: new Date(),
      },
    })
    .returning();

  const mapped = { ...entry, updatedAt: entry.updatedAt?.toISOString() ?? null };
  res.json(UpsertLeaderboardEntryResponse.parse(mapped));
});

export default router;
