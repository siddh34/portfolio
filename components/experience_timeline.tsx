interface experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string[];
}

interface ExperienceTimelineProps {
  experience: experience[];
}

function ExperienceTimeline(props: ExperienceTimelineProps) {
  return (
    <div class="space-y-8">
      {props.experience.map((exp) => {
        return (
          <div class="grid gap-3 border-l-2 border-slate-200 pl-5 dark:border-slate-700 md:grid-cols-[1fr_180px]">
            <div>
              <h3 class="text-lg font-bold text-slate-950 dark:text-white">
                {exp.position}
              </h3>
              <p class="mt-0.5 text-sm font-semibold text-[#1f4e79] dark:text-sky-400">
                {exp.company}
              </p>
              <ul class="mt-4 space-y-2">
                {exp.description.map((desc) => (
                  <li class="text-sm leading-6 text-slate-600 dark:text-slate-400">
                    <span class="mr-2 text-[#1f4e79]">•</span>
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
            <p class="text-sm font-semibold text-slate-500 dark:text-slate-400 md:text-right">
              {exp.startDate} - {exp.endDate}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default ExperienceTimeline;
