import { 
  NewsroomDashboardData, 
  NewsroomSettings, 
  NewsSource, 
  GeneratedArticlePayload 
} from '../types/newsroom';
import { Article } from '../types';
import { ARTICLES } from '../data/mockData';

export async function fetchNewsroomData(): Promise<NewsroomDashboardData | null> {
  try {
    const res = await fetch('/api/newsroom/data');
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error('Failed to fetch newsroom data from server:', err);
  }
  return null;
}

export async function updateNewsroomSettings(settings: Partial<NewsroomSettings>): Promise<boolean> {
  try {
    const res = await fetch('/api/newsroom/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings)
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to update newsroom settings:', err);
    return false;
  }
}

export async function toggleEmergencyPause(): Promise<boolean | null> {
  try {
    const res = await fetch('/api/newsroom/pause', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (res.ok) {
      const data = await res.json();
      return data.emergencyPaused;
    }
  } catch (err) {
    console.error('Failed to toggle emergency pause:', err);
  }
  return null;
}

export async function saveNewsSource(source: Partial<NewsSource>): Promise<boolean> {
  try {
    const res = await fetch('/api/newsroom/sources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(source)
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to save news source:', err);
    return false;
  }
}

export async function deleteNewsSource(sourceId: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/newsroom/sources/${sourceId}`, {
      method: 'DELETE'
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to delete news source:', err);
    return false;
  }
}

export async function approveQueueStory(itemId: string, reviewer: string = 'Editorial Admin'): Promise<Article | null> {
  try {
    const res = await fetch(`/api/newsroom/queue/${itemId}/approve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewer })
    });
    if (res.ok) {
      const data = await res.json();
      // Notify client components of new article
      window.dispatchEvent(new CustomEvent('hangout_article_published', { detail: data.article }));
      return data.article;
    }
  } catch (err) {
    console.error('Failed to approve queue story:', err);
  }
  return null;
}

export async function rejectQueueStory(itemId: string, reason: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/newsroom/queue/${itemId}/reject`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason })
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to reject queue story:', err);
    return false;
  }
}

export async function saveDraftEdits(
  itemId: string,
  payload: Partial<GeneratedArticlePayload> & { status?: string; scheduledAt?: string }
): Promise<boolean> {
  try {
    const res = await fetch(`/api/newsroom/queue/${itemId}/edit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to save draft edits:', err);
    return false;
  }
}

export async function deleteQueueStory(itemId: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/newsroom/queue/${itemId}`, {
      method: 'DELETE'
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to delete queue story:', err);
    return false;
  }
}

export async function retryQueueStory(itemId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`/api/newsroom/queue/${itemId}/retry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, error: json.error || 'Retry failed' };
    }
    return { success: true };
  } catch (err: any) {
    console.error('Failed to retry queue story:', err);
    return { success: false, error: err?.message || 'Network error' };
  }
}

export async function triggerManualDiscovery(): Promise<{ success: boolean; result?: any }> {
  try {
    const res = await fetch('/api/newsroom/run-discovery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (res.ok) {
      const data = await res.json();
      return { success: true, result: data.result };
    }
  } catch (err) {
    console.error('Failed to run discovery:', err);
  }
  return { success: false };
}

export async function fetchLiveArticlesFromServer(): Promise<Article[]> {
  try {
    const res = await fetch('/api/articles');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    }
  } catch {
    // Fallback gracefully
  }
  return ARTICLES;
}

export async function pingGoogleSearchConsole(): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch('/api/newsroom/ping-gsc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error('Failed to ping Google Search Console:', err);
  }
  return { success: false, message: 'Server communication error' };
}

export async function testSocialBroadcast(): Promise<{ success: boolean; destinations?: string[] }> {
  try {
    const res = await fetch('/api/newsroom/test-social', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error('Failed to test social broadcast:', err);
  }
  return { success: false };
}

