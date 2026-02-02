export interface Event {
  name: string;
  mode: string;
  city: string;
  cost: string;
  skill: string;
  techTags: string[];
  verdict: "Worth it" | "Maybe" | "Skip";

  // 👇 ADD THESE
  overview: string;
  attend: string;
  skip: string;
  link: string;
}
