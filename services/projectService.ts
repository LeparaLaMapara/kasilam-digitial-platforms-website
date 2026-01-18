import yaml from 'js-yaml';
import { Project } from '../types';

export const fetchProjects = async (): Promise<Project[]> => {
  try {
    const response = await fetch('/data/projects.yml');
    
    if (!response.ok) {
      throw new Error(`Failed to fetch projects config: ${response.statusText}`);
    }

    const text = await response.text();
    // Use js-yaml to parse the content. 
    // We expect the root to be an array of projects based on the example YAML.
    const data = yaml.load(text) as Project[];
    
    return data;
  } catch (error) {
    console.error("Error loading project data:", error);
    return [];
  }
};