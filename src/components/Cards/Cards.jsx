import './Cards.css'

const ProjectCard = ({ projects }) => {
    return(
         <div className="card">
            <img src={projects.img_src} className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-id">{projects.id}</h5>
                    <h5 className="card-title">{projects.title}</h5>
                    <p className="card-text">{projects.description}</p>
                    <p> {projects.tech}</p>
                </div>
        </div>
    
    )
}
 export default ProjectCard;   