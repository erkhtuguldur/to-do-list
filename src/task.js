class Task{
    #description;
    #title;
    #dueDate;
    #priority;
    #status;
    #id
    #projectId
    static allTasks=[];
    constructor(description,title,dueDate,priority,status,id,projectId){
        this.#description=description;
        this.#title=title;
        this.#dueDate=dueDate;
        this.#priority=priority;
        this.#status=status;
        this.#id=id
        this.#projectId=projectId;
        Task.allTasks.push(this);
    }
    get description(){
        return this.#description;
    }
    get title(){
        return this.#title;
    }
    get dueDate(){
        return this.#dueDate;
    }
    get priority(){
        return this.#priority;
    }
    get status(){
        return this.#status;
    }
    get id(){
        return this.#id;
    }

    get projectId(){
        return this.#projectId
    }

    set id(id){
        this.#id=id;
    }
    set description(description){
        this.#description=description;
    }
    set title(title){
        this.#title=title;;
    }
    set dueDate(dueDate){
        this.#dueDate=dueDate;
    }
    set priority(priority){
        this.#priority=priority;
    }
    set status(status){
        this.#status=status;
    }

   static getTaskById(id){
        for(const task of Task.allTasks){
            if(task.id==id){
                return task;
            }
            
        }
        return -1;
    }
    static deleteTaskById(id){
        for(let i=0;i<Task.allTasks.length;i++){
            if(Task.allTasks[i].id==id){
                Task.allTasks.splice(i,1);
            }
            
        }
    }
    


}
export default Task;