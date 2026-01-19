/**
 * Control Schedules Hooks
 * TanStack Query hooks for follow-up appointments
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import controlSchedulesService from '../services/control-schedules.service';

export const controlScheduleKeys = {
    all: ['controlSchedules'],
    detail: (id) => ['controlSchedules', id],
};

// Get user's control schedules
export function useControlSchedules() {
    return useQuery({
        queryKey: controlScheduleKeys.all,
        queryFn: () => controlSchedulesService.getSchedules(),
    });
}

// Get single schedule
export function useControlSchedule(id) {
    return useQuery({
        queryKey: controlScheduleKeys.detail(id),
        queryFn: () => controlSchedulesService.getScheduleById(id),
        enabled: !!id,
    });
}

// Create control schedule
export function useCreateControlSchedule() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => controlSchedulesService.createSchedule(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: controlScheduleKeys.all });
        },
    });
}
