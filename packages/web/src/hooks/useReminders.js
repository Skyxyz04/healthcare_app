/**
 * Medicine Reminders Hooks
 * TanStack Query hooks for medicine reminders
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import remindersService from '../services/reminders.service';

export const reminderKeys = {
    all: ['reminders'],
    byDate: (date) => ['reminders', date],
};

// Get today's reminders
export function useReminders(date) {
    return useQuery({
        queryKey: reminderKeys.byDate(date || new Date().toISOString().split('T')[0]),
        queryFn: () => remindersService.getReminders(date),
    });
}

// Mark medicine as taken
export function useMarkMedicineTaken() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => remindersService.markTaken(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: reminderKeys.all });
        },
    });
}

// Mark medicine as not taken
export function useMarkMedicineUntaken() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => remindersService.markUntaken(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: reminderKeys.all });
        },
    });
}
