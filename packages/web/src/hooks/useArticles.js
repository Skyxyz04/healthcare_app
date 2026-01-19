/**
 * Articles Hooks
 * TanStack Query hooks for article operations
 */
import { useQuery } from '@tanstack/react-query';
import articlesService from '../services/articles.service';

// Query keys
export const articleKeys = {
    all: ['articles'],
    lists: () => [...articleKeys.all, 'list'],
    list: (params) => [...articleKeys.lists(), params],
    details: () => [...articleKeys.all, 'detail'],
    detail: (id) => [...articleKeys.details(), id],
    categories: () => [...articleKeys.all, 'categories'],
};

/**
 * Hook to fetch articles with filters
 * @param {Object} params - Filter parameters
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useArticles(params = {}, options = {}) {
    return useQuery({
        queryKey: articleKeys.list(params),
        queryFn: () => articlesService.list(params),
        ...options,
    });
}

/**
 * Hook to fetch article categories
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useArticleCategories(options = {}) {
    return useQuery({
        queryKey: articleKeys.categories(),
        queryFn: articlesService.getCategories,
        staleTime: 1000 * 60 * 30, // 30 minutes
        ...options,
    });
}

/**
 * Hook to fetch single article
 * @param {string} id - Article ID
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useArticle(id, options = {}) {
    return useQuery({
        queryKey: articleKeys.detail(id),
        queryFn: () => articlesService.getById(id),
        enabled: !!id,
        ...options,
    });
}
