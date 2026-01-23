import { useParams } from "react-router-dom";
import { PROJECTS } from "../data/projects";

export default function ProjectDetail() {
    const { id } = useParams();
    const project = PROJECTS.find((p) => p.id === id);

    if (!project) {
        return (
            <div className="pt-40 px-4 text-center">
                <h1 className="text-2xl font-bold">Project not found</h1>
            </div>
        );
    }

    return (
        <div className="pt-40 px-4 md:px-8 max-container min-h-screen">
            <h1 className="text-4xl md:text-8xl font-bold tracking-tighter mb-8">{project.title}</h1>
        </div>
    );
}
