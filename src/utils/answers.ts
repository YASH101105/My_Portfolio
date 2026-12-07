import { achievements, person, projects, skills } from "../data/portfolio.ts";
export function answer(input: string): string {
  const q = input.toLowerCase().trim();
  if (/contact|email|reach/.test(q)) return person.email;
  if (/available|intern|hiring/.test(q))
    return "Yes. Yash is open to backend, software engineering and AI engineering internships.";
  const project = projects.find((p) =>
    q.includes(p.title.split(" ")[0].toLowerCase()),
  );
  if (project) return project.description + " " + project.status + ".";
  if (/learning|agent|generative|\bai\b/.test(q))
    return skills["AI · currently learning"].join(", ") + ".";
  if (/strongest|language/.test(q))
    return "Java is my main language for backend development and problem solving.";
  if (/technolog|skills|stack/.test(q))
    return (
      "My main stack includes " +
      [
        ...skills.Programming,
        ...skills.Backend.slice(0, 4),
        "PostgreSQL",
        "React",
      ].join(", ") +
      "."
    );
  return "I can answer questions about projects, skills, internship availability and contact details. Try “What is InvestX?”";
}
export function command(input: string): string {
  const commands: Record<string, string> = {
    help: "help · whoami · about · skills · projects · education · achievements · github · contact · resume · clear",
    whoami: person.name + " · " + person.title,
    about: person.summary,
    skills: Object.values(skills).flat().join(", "),
    projects: projects.map((p) => p.title + " · " + p.subtitle).join("\n"),
    education: person.degree + " · " + person.college + " · " + person.batch,
    achievements: achievements.join("\n"),
    github: person.github,
    contact: person.email,
    resume: person.resume,
    clear: "",
  };
  const key = input.toLowerCase().trim();
  return Object.hasOwn(commands, key)
    ? commands[key]
    : "Unknown command. Type help for the available commands.";
}
export const mailto = (
  name: string,
  email: string,
  subject: string,
  message: string,
) =>
  "mailto:" +
  person.email +
  "?subject=" +
  encodeURIComponent(subject) +
  "&body=" +
  encodeURIComponent(message + "\n\n" + name + "\n" + email);
