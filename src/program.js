import Project from "./project"
class Program{
    #projects= [];

    get projects(){
        return this.#projects;
    }
    createProject(name,id){
        const newProject= new Project(name,id);
        this.#projects.push(newProject);
    }
    deleteProject(id){
        for(let i=0;i<this.#projects.length;i++){
            if(this.#projects[i].id==id){
                this.#projects.splice(i,1);
            }
        }
    }
}