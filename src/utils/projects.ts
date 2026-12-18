import { getCollection } from 'astro:content';
export const publishedProjects = async () =>
  (await getCollection('projects', ({ data }) => !data.draft)).sort(
    (a, b) =>
      (b.data.completionDate?.getTime() ?? b.data.publishedDate?.getTime() ?? 0) -
        (a.data.completionDate?.getTime() ?? a.data.publishedDate?.getTime() ?? 0) ||
      a.id.localeCompare(b.id),
  );
