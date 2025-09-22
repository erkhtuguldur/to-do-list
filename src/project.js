import Task from "./task";


class Project{
    #name;
    #id
    #tasks=[];
    constructor(name,id){
        this.#name=name;
        this.#id=id;
    }

    get name(){
        return this.#name;
    }

    get tasks(){
        return this.#tasks;
    }
    set name(name){
        this.#name=name;
    }
    get id(){
        return this.#id;
    }

    createTask(description,title,dueDate,priority,status,id,projectId){
        const newTask = new Task(description,title,dueDate,priority,status,id,projectId);
        this.#tasks.push(newTask);
        return newTask;
    }

    deleteTask(id){
       for(let i=0;i<this.#tasks.length;i++){
        if(this.#tasks[i].id==id){
            this.#tasks.splice(i,1);
        }
       }
    }
    getTaskById(id){
        for(let i=0;i<this.#tasks.length;i++){
            if(this.#tasks[i].id==id){
                return this.tasks[i];
            }
        }
        return -1;
    }

}

export default Project;