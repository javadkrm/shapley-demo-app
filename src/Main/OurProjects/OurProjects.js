import './OurProjects.css'
import ProjectsInfo from './ProjectsInfos/ProjectsInfo,'

export default function OurProjects () {

    return (

        <div className='OurProjects-container'>
            <div className='OurProjects-title'>
                <h3 className='OurProjects-h3'>
                    Our Latest Projects
                </h3>
                <p className='OurProjects-txt'>
                    Here is our latest projects. You'll love them!
                </p>
            </div>
            <div className='OurProjects-images'>
                <ProjectsInfo imgSrc='photo-144.jpg'/>
                <ProjectsInfo imgSrc='photo-145.jpg'/>
                <ProjectsInfo imgSrc='photo-144.jpg'/>
                <ProjectsInfo imgSrc='photo-145.jpg'/>
                <ProjectsInfo imgSrc='photo-144.jpg'/>
                <ProjectsInfo imgSrc='photo-145.jpg'/>
                <ProjectsInfo imgSrc='photo-144.jpg'/>
                <ProjectsInfo imgSrc='photo-145.jpg'/>
            </div>
        </div>
    ) 
}