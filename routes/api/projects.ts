import data from "../../data/data.json" with { type: "json" };

export const handler = {
  GET(): Response {
    return new Response(
      JSON.stringify({
        projects: data.projects,
        skillsToIcon: data.skillsIcon,
      }),
    );
  },
};
