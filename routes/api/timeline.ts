import data from "../../data/data.json" with { type: "json" };

export const handler = {
  GET(): Response {
    return new Response(
      JSON.stringify({ expData: data.experience, edData: data.education }),
    );
  },
};
