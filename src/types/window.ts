export type AppID =
  | "overview"
  | "about"
  | "skills"
  | "projects"
  | "mission34"
  | "certifications"
  | "contact"
  | "hobbies"

export type WindowInstance = {
  id: AppID
  zIndex: number
}
