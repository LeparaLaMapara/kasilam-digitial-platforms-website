export interface Project {
  name: string;
  description: string;
  url: string;
  image?: string;
}

export interface ProjectData {
  projects: Project[];
}