import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import {
  AIQueryRequest,
  AIQueryResponse,
  AIRecommendationResponse,
  AIRecommendation,
} from '../../../interfaces';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
  key: string;
}

interface CacheStats {
  hits: number;
  misses: number;
  sets: number;
  deletes: number;
  size: number;
}

@Injectable()
export class CacheService {
  private readonly logger = new Logger(CacheService.name);
  private readonly cache: Map<string, CacheEntry<any>> = new Map();
  private readonly defaultTTL: number;
  private readonly maxSize: number;
  private readonly stats: CacheStats = {
    hits: 0,
    misses: 0,
    sets: 0,
    deletes: 0,
    size: 0,
  };

  constructor(private readonly configService: ConfigService) {
    this.defaultTTL = this.configService.get<number>('CACHE_DEFAULT_TTL', 300000); // 5 minutes
    this.maxSize = this.configService.get<number>('CACHE_MAX_SIZE', 1000);

    // Clean up expired entries every minute
    setInterval(() => this.cleanup(), 60000);
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const entry = this.cache.get(key);

      if (!entry) {
        this.stats.misses++;
        return null;
      }

      // Check if entry has expired
      if (Date.now() > entry.timestamp + entry.ttl) {
        this.cache.delete(key);
        this.stats.deletes++;
        this.stats.misses++;
        this.logger.debug(`Cache entry expired for key: ${key}`);
        return null;
      }

      this.stats.hits++;
      this.logger.debug(`Cache hit for key: ${key}`);
      return entry.data;
    } catch (error) {
      this.logger.error(`Error getting cache entry for key ${key}: ${error.message}`, error.stack);
      return null;
    }
  }

  async set<T>(key: string, data: T, ttl?: number): Promise<void> {
    try {
      // Ensure we don't exceed max size
      if (this.cache.size >= this.maxSize) {
        this.evictOldest();
      }

      const entry: CacheEntry<T> = {
        data,
        timestamp: Date.now(),
        ttl: ttl || this.defaultTTL,
        key,
      };

      this.cache.set(key, entry);
      this.stats.sets++;
      this.stats.size = this.cache.size;
      this.logger.debug(`Cache set for key: ${key}, TTL: ${entry.ttl}ms`);
    } catch (error) {
      this.logger.error(`Error setting cache entry for key ${key}: ${error.message}`, error.stack);
    }
  }

  async delete(key: string): Promise<boolean> {
    try {
      const deleted = this.cache.delete(key);
      if (deleted) {
        this.stats.deletes++;
        this.stats.size = this.cache.size;
        this.logger.debug(`Cache deleted for key: ${key}`);
      }
      return deleted;
    } catch (error) {
      this.logger.error(`Error deleting cache entry for key ${key}: ${error.message}`, error.stack);
      return false;
    }
  }

  async clear(): Promise<void> {
    try {
      this.cache.clear();
      this.stats.size = 0;
      this.logger.log('Cache cleared');
    } catch (error) {
      this.logger.error(`Error clearing cache: ${error.message}`, error.stack);
    }
  }

  async cacheQueryResult(queryRequest: AIQueryRequest, response: AIQueryResponse): Promise<void> {
    const key = this.generateQueryKey(queryRequest);
    await this.set(key, response, this.defaultTTL * 2); // Cache queries for longer
  }

  async getCachedQueryResult(queryRequest: AIQueryRequest): Promise<AIQueryResponse | null> {
    const key = this.generateQueryKey(queryRequest);
    return this.get<AIQueryResponse>(key);
  }

  async cacheRecommendations(tripId: string, response: AIRecommendationResponse): Promise<void> {
    const key = `recommendations:${tripId}:${response.category}`;
    await this.set(key, response, this.defaultTTL * 3); // Cache recommendations for longer
  }

  async getCachedRecommendations(tripId: string, category?: string): Promise<AIRecommendationResponse | null> {
    const key = category ? `recommendations:${tripId}:${category}` : `recommendations:${tripId}`;
    return this.get<AIRecommendationResponse>(key);
  }

  async cacheExternalData(location: string, dataType: string, data: any): Promise<void> {
    const key = `external:${location}:${dataType}`;
    await this.set(key, data, this.defaultTTL * 6); // Cache external data for longer
  }

  async getCachedExternalData(location: string, dataType: string): Promise<any> {
    const key = `external:${location}:${dataType}`;
    return this.get(key);
  }

  async cacheUserData(userId: string, dataType: string, data: any): Promise<void> {
    const key = `user:${userId}:${dataType}`;
    await this.set(key, data, this.defaultTTL * 4); // Cache user data
  }

  async getCachedUserData(userId: string, dataType: string): Promise<any> {
    const key = `user:${userId}:${dataType}`;
    return this.get(key);
  }

  async cachePopularQueries(queries: Array<{ query: string; frequency: number }>): Promise<void> {
    const key = 'popular_queries';
    await this.set(key, queries, this.defaultTTL * 10); // Cache popular queries for longer
  }

  async getPopularQueries(): Promise<Array<{ query: string; frequency: number }> | null> {
    const key = 'popular_queries';
    return this.get(key);
  }

  async incrementQueryFrequency(query: string): Promise<void> {
    const key = `query_freq:${this.normalizeQuery(query)}`;
    const current = await this.get<number>(key) || 0;
    await this.set(key, current + 1, this.defaultTTL * 20); // Long TTL for frequency tracking
  }

  async getQueryFrequency(query: string): Promise<number> {
    const key = `query_freq:${this.normalizeQuery(query)}`;
    return this.get<number>(key) || 0;
  }

  async cacheUserPreferences(userId: string, preferences: string[]): Promise<void> {
    const key = `preferences:${userId}`;
    await this.set(key, preferences, this.defaultTTL * 5);
  }

  async getCachedUserPreferences(userId: string): Promise<string[] | null> {
    const key = `preferences:${userId}`;
    return this.get<string[]>(key);
  }

  async invalidateTripCache(tripId: string): Promise<void> {
    try {
      const keysToDelete: string[] = [];

      for (const [key] of this.cache.entries()) {
        if (key.includes(tripId)) {
          keysToDelete.push(key);
        }
      }

      for (const key of keysToDelete) {
        await this.delete(key);
      }

      this.logger.log(`Invalidated ${keysToDelete.length} cache entries for trip ${tripId}`);
    } catch (error) {
      this.logger.error(`Error invalidating trip cache for ${tripId}: ${error.message}`, error.stack);
    }
  }

  async invalidateUserCache(userId: string): Promise<void> {
    try {
      const keysToDelete: string[] = [];

      for (const [key] of this.cache.entries()) {
        if (key.includes(userId)) {
          keysToDelete.push(key);
        }
      }

      for (const key of keysToDelete) {
        await this.delete(key);
      }

      this.logger.log(`Invalidated ${keysToDelete.length} cache entries for user ${userId}`);
    } catch (error) {
      this.logger.error(`Error invalidating user cache for ${userId}: ${error.message}`, error.stack);
    }
  }

  getStats(): CacheStats {
    return { ...this.stats };
  }

  getCacheInfo(): {
    size: number;
    maxSize: number;
    hitRate: number;
    memoryUsage: string;
  } {
    const hitRate = this.stats.hits + this.stats.misses > 0
      ? (this.stats.hits / (this.stats.hits + this.stats.misses)) * 100
      : 0;

    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      hitRate: Math.round(hitRate * 100) / 100,
      memoryUsage: this.estimateMemoryUsage(),
    };
  }

  async isHealthy(): Promise<boolean> {
    try {
      // Test basic cache operations
      const testKey = 'health_check_test';
      const testValue = { test: true, timestamp: Date.now() };

      await this.set(testKey, testValue, 1000);
      const retrieved = await this.get(testKey);

      // Clean up test entry
      await this.delete(testKey);

      return retrieved !== null && retrieved.test === true;
    } catch (error) {
      this.logger.error(`Cache health check failed: ${error.message}`, error.stack);
      return false;
    }
  }

  private generateQueryKey(queryRequest: AIQueryRequest): string {
    const normalizedQuery = this.normalizeQuery(queryRequest.query);
    const contextHash = this.hashObject(queryRequest.context || {});
    return `query:${queryRequest.trip_id}:${normalizedQuery}:${contextHash}`;
  }

  private normalizeQuery(query: string): string {
    return query
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private hashObject(obj: any): string {
    // Simple hash function (in production, use a proper hashing library)
    return btoa(JSON.stringify(obj)).replace(/[^a-zA-Z0-9]/g, '').substring(0, 8);
  }

  private evictOldest(): void {
    let oldestKey: string | null = null;
    let oldestTime = Date.now();

    for (const [key, entry] of this.cache.entries()) {
      if (entry.timestamp < oldestTime) {
        oldestTime = entry.timestamp;
        oldestKey = key;
      }
    }

    if (oldestKey) {
      this.cache.delete(oldestKey);
      this.stats.deletes++;
      this.logger.debug(`Evicted oldest cache entry: ${oldestKey}`);
    }
  }

  private cleanup(): void {
    try {
      const now = Date.now();
      const keysToDelete: string[] = [];

      for (const [key, entry] of this.cache.entries()) {
        if (now > entry.timestamp + entry.ttl) {
          keysToDelete.push(key);
        }
      }

      for (const key of keysToDelete) {
        this.cache.delete(key);
        this.stats.deletes++;
      }

      this.stats.size = this.cache.size;

      if (keysToDelete.length > 0) {
        this.logger.debug(`Cleaned up ${keysToDelete.length} expired cache entries`);
      }
    } catch (error) {
      this.logger.error(`Error during cache cleanup: ${error.message}`, error.stack);
    }
  }

  private estimateMemoryUsage(): string {
    try {
      let totalSize = 0;
      for (const [key, entry] of this.cache.entries()) {
        totalSize += key.length * 2; // String size in bytes (approximate)
        totalSize += JSON.stringify(entry.data).length * 2;
        totalSize += 64; // Overhead for each entry
      }

      if (totalSize < 1024) {
        return `${totalSize} bytes`;
      } else if (totalSize < 1024 * 1024) {
        return `${Math.round(totalSize / 1024)} KB`;
      } else {
        return `${Math.round(totalSize / (1024 * 1024))} MB`;
      }
    } catch (error) {
      return 'Unknown';
    }
  }
}