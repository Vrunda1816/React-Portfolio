import ProjectCard from "../../components/Cards/Cards";
import { projects_data } from "../../data/projects";

import './ProjectPage.css'

const ProjectPage = () => {
    return (
            <div className="container d-grid">
                {
                    projects_data.map((projects, index) => (
                        <ProjectCard projects={projects} key={projects.id} />
                    ))
                }
            </div>

    )
}

export default ProjectPage;