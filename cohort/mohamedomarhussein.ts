interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Mohamed Omar Hussein",
  location: "Your City, Country",
  goals: ["Learn TypeScript", "Build full-stack applications"],
  githubUrl: "https://github.com/mohamedomarhussein",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are: ${member.goals.join(", ")}.`;
}

console.log(introduce(me));
