import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { VideoAnalysis, VideoMetadata, ExternalBlob } from '@/backend';

export function useGetAllVideoAnalyses() {
  const { actor, isFetching } = useActor();

  return useQuery<VideoAnalysis[]>({
    queryKey: ['videoAnalyses'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllVideoAnalyses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetVideoAnalysis(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<VideoAnalysis>({
    queryKey: ['videoAnalysis', id],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getVideoAnalysis(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useUploadVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      video,
      metadata,
    }: {
      id: string;
      video: ExternalBlob;
      metadata: VideoMetadata;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.uploadVideo(id, video, metadata);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videoAnalyses'] });
    },
  });
}
