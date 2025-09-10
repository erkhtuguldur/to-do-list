class Task{
    #description;
    #title;
    #dueDate;
    #priority;
    #status;
    #id
    constructor(description,title,dueDate,priority,status,id){
        this.#description=description;
        this.#title=title;
        this.#dueDate=dueDate;
        this.#priority=priority;
        this.#status=status;
        this.#id=id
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
    

}
export default Task;