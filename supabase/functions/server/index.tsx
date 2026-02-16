import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

// Health check
app.get('/make-server-dc856d15/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get all progress
app.get('/make-server-dc856d15/progress', async (c) => {
  try {
    const progressData = await kv.get('user-progress');
    return c.json({ progress: progressData || { lessons: {} } });
  } catch (error) {
    console.log(`Error fetching progress: ${error}`);
    return c.json({ error: 'Failed to fetch progress' }, 500);
  }
});

// Update lesson progress
app.post('/make-server-dc856d15/progress/lesson/:lessonId', async (c) => {
  try {
    const { lessonId } = c.req.param();
    const body = await c.req.json();
    const { completed, watchedTime } = body;

    // Get current progress
    const currentProgress = await kv.get('user-progress') || { lessons: {} };

    // Update lesson progress
    currentProgress.lessons[lessonId] = {
      lessonId,
      completed: completed || false,
      watchedTime: watchedTime || 0,
      lastWatched: Date.now(),
    };

    // Save updated progress
    await kv.set('user-progress', currentProgress);

    return c.json({ success: true, progress: currentProgress });
  } catch (error) {
    console.log(`Error updating lesson progress for ${c.req.param('lessonId')}: ${error}`);
    return c.json({ error: 'Failed to update progress' }, 500);
  }
});

// Set last watched lesson
app.post('/make-server-dc856d15/progress/last-lesson', async (c) => {
  try {
    const body = await c.req.json();
    const { subjectId, topicId, lessonId } = body;

    // Get current progress
    const currentProgress = await kv.get('user-progress') || { lessons: {} };

    // Update last lesson
    currentProgress.lastLesson = { subjectId, topicId, lessonId };

    // Save updated progress
    await kv.set('user-progress', currentProgress);

    return c.json({ success: true, progress: currentProgress });
  } catch (error) {
    console.log(`Error setting last lesson: ${error}`);
    return c.json({ error: 'Failed to set last lesson' }, 500);
  }
});

// Mark lesson as complete
app.post('/make-server-dc856d15/progress/lesson/:lessonId/complete', async (c) => {
  try {
    const { lessonId } = c.req.param();

    // Get current progress
    const currentProgress = await kv.get('user-progress') || { lessons: {} };

    // Mark as complete
    currentProgress.lessons[lessonId] = {
      ...currentProgress.lessons[lessonId],
      lessonId,
      completed: true,
      lastWatched: Date.now(),
    };

    // Save updated progress
    await kv.set('user-progress', currentProgress);

    return c.json({ success: true, progress: currentProgress });
  } catch (error) {
    console.log(`Error marking lesson ${c.req.param('lessonId')} as complete: ${error}`);
    return c.json({ error: 'Failed to mark lesson as complete' }, 500);
  }
});

// Record study time
app.post('/make-server-dc856d15/progress/record-time', async (c) => {
  try {
    const body = await c.req.json();
    const { subjectId, timeInSeconds, date } = body;

    // Get current progress
    const currentProgress = await kv.get('user-progress') || { lessons: {}, dailyStats: {} };

    // Initialize dailyStats if not exists
    if (!currentProgress.dailyStats) {
      currentProgress.dailyStats = {};
    }

    // Get or create today's stats
    const todayStats = currentProgress.dailyStats[date] || {
      date,
      totalTime: 0,
      lessonsCompleted: 0,
      subjects: {},
    };

    // Update stats
    todayStats.totalTime += timeInSeconds;
    todayStats.subjects[subjectId] = (todayStats.subjects[subjectId] || 0) + timeInSeconds;

    // Save updated stats
    currentProgress.dailyStats[date] = todayStats;

    // Save to KV store
    await kv.set('user-progress', currentProgress);

    return c.json({ success: true, progress: currentProgress });
  } catch (error) {
    console.log(`Error recording study time: ${error}`);
    return c.json({ error: 'Failed to record study time' }, 500);
  }
});

// Reset all progress (for development/testing)
app.delete('/make-server-dc856d15/progress/reset', async (c) => {
  try {
    await kv.del('user-progress');
    return c.json({ success: true, message: 'Progress reset successfully' });
  } catch (error) {
    console.log(`Error resetting progress: ${error}`);
    return c.json({ error: 'Failed to reset progress' }, 500);
  }
});

Deno.serve(app.fetch);