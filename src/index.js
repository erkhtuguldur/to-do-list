import "./style.css";
import Program from "./program.js";
import Task from "./task.js";
import { isToday } from "date-fns";

import { isThisWeek } from "date-fns";
const program = new Program();
let currentProject = null;
let currentMenu=null;
function initEvents() {
    const addProjectButton = document.querySelector("#addProjectButton");
    const addTaskButton=document.querySelector("#addTask");
    const allTaskMenu=document.querySelector("#allTaskMenu");
    const todayMenu=document.querySelector("#todayMenu");
    const thisWeekMenu=document.querySelector("#thisWeekMenu");

    addProjectButton.addEventListener("click", (event) => {
        addProjectEventHandler(event.target)
    });

    addTaskButton.addEventListener("click",(event)=>{
        addTaskEventHandler(event.currentTarget);
    })

    allTaskMenu.addEventListener("click",listAllTasks)
    todayMenu.addEventListener("click", listToday);
    thisWeekMenu.addEventListener("click",listThisWeek);
}


function addProjectEventHandler(targetNode) {
    if (!targetNode.classList.contains("addProjectForm")) {
        const textCont = targetNode.textContent;
        targetNode.textContent = "";
        targetNode.classList.add("addProjectForm");

        const input = document.createElement("input");
        input.type = "text";
        input.classList.add("projectNameInput");
        input.maxlength = 20;

        const add = document.createElement("button");
        add.id = "projectAddButton";
        add.classList.add("projectFormButton");

        input.placeholder = "Enter Project Name";
        add.textContent = "Add";

        const cancel = document.createElement("button");
        cancel.id = "projectCancelButton";
        cancel.textContent = "Cancel";
        cancel.classList.add("projectFormButton");

        const buttonsContainer = document.createElement("div");
        buttonsContainer.classList.add("buttonsContainer");
        buttonsContainer.append(add, cancel);

        targetNode.append(input, buttonsContainer);
        input.focus();
        add.addEventListener("click", () => {
            const project = program.createProject(input.value, crypto.randomUUID());
            createProjectDom(project);
            targetNode.replaceChildren();
            targetNode.textContent = textCont;
            targetNode.classList.remove("addProjectForm");
        });

        cancel.addEventListener("click", () => {
            targetNode.replaceChildren();
            targetNode.textContent = textCont;
            targetNode.classList.remove("addProjectForm");
        });
    }
}

function createProjectDom(project) {
    const addProjectButton = document.querySelector("#addProjectButton");
    const projectsMenu = document.querySelector("#projectsMenu");
    const projectWrapper = document.createElement("div");
    projectWrapper.id = project.id;


    const projectNameWrapper = document.createElement("div");
    projectNameWrapper.textContent = project.name;
    projectWrapper.classList.add("projectItem", "hoverable");


    const dropdown = document.createElement("div");
    dropdown.classList.add("dropdown");

    const modifyButton = document.createElement("div");
    modifyButton.classList.add("modifyButton");

    const dropdownContent = document.createElement("div")
    dropdownContent.classList.add("dropdownContent");

    const projectRename = document.createElement("div");
    projectRename.classList.add("projectRename", "dropdownButton")
    projectRename.textContent = "Rename";

    const projectDelete = document.createElement("div");
    projectDelete.classList.add("projectDelete", "dropdownButton");
    projectDelete.textContent = "Delete";

    projectWrapper.addEventListener("click", (e) => {
          if (e.target.closest(".dropdownContent")) return;
        if (e.target.closest(".projectDelete")) return;
        if (e.target.closest(".projectRename")) return;
        projectSelect(e.currentTarget);
    });



    projectDelete.addEventListener("click", projectDeleter);
    projectRename.addEventListener("click",()=>projectRenamer(projectWrapper));
    dropdownContent.append(projectRename, projectDelete);
    dropdown.append(modifyButton, dropdownContent);

    projectWrapper.append(projectNameWrapper, dropdown);
    addProjectButton.after(projectWrapper);
}

function projectSelect(projectItem) {
    const tasksContainer=document.querySelector("#tasksContainer");
    const addTaskButton = document.querySelector("#addTask");
    if (currentProject) {
        currentProject.classList.remove("selected");
        currentProject=null;
    }
    if(currentMenu){
        currentMenu.classList.remove("selected");
        currentMenu=null
    }
    tasksContainer.replaceChildren(addTaskButton);
    addTaskButton.classList.remove("hide");
    currentProject = projectItem;
    currentProject.classList.add("selected");
    const idx=program.getProjectIndexById(currentProject.id);
    if (idx === -1) return;
    const project = program.projects[idx];
    for(const task of project.tasks){
        createTaskDom(task);
    }

    updateMain(projectItem.id);
}


function updateMain(id) {
    const index = program.getProjectIndexById(id);
    if (index != -1) {
        const project = program.projects[index];
        changeTasksTitle(project.name);
        // addTaskButton.classList.remove("hide");
    }
    else {
        listAllTasks();
    }
}

function changeTasksTitle(str){
    const tasksTitle = document.querySelector("#tasksTitle");
    tasksTitle.replaceChildren();
    const taskTitleWrapper = document.createElement("div");
    taskTitleWrapper.id = "taskTitleWrapper";
    taskTitleWrapper.textContent = str;
    tasksTitle.append(taskTitleWrapper);
}

function projectDeleter(e) {
    const wrapper = e.target.closest(".projectItem");
    const idx=program.getProjectIndexById(wrapper.id);
    const project=program.projects[idx];
    for(const task of project.tasks){
        project.deleteTask(task.id);
        Task.deleteTaskById(task.id);
    }
    const tasksContainer=document.querySelector("#tasksContainer");
    const addTaskButton = document.querySelector("#addTask");
    tasksContainer.replaceChildren(addTaskButton);
    program.deleteProject(wrapper.id);
    wrapper.remove();
    updateMain(null);
}

function projectRenamer(targetNode) {

    for(const child of targetNode.children){
        child.classList.add("hide");
    }
    const projectId = program.getProjectIndexById(targetNode.closest(".projectItem").id);
    const project = program.projects[projectId];
    targetNode.classList.add("renameProjectForm");

    const input = document.createElement("input");
    input.type = "text";
    input.classList.add("projectNameInput");
    input.maxlength = 20;

    const confirm = document.createElement("button");
    confirm.id = "projectRenameButton";
    confirm.classList.add("projectFormButton");

    input.value = project.name;
    confirm.textContent = "Confirm";

    const cancel = document.createElement("button");
    cancel.id = "renameCancelButton";
    cancel.textContent = "Cancel";
    cancel.classList.add("projectFormButton");

    const buttonsContainer = document.createElement("div");
    buttonsContainer.classList.add("buttonsContainer");
    buttonsContainer.append(confirm, cancel);

    targetNode.append(input, buttonsContainer);
    input.focus();
    confirm.addEventListener("click", () => {
        project.name=input.value;
        input.remove();
        buttonsContainer.remove();
        for(const child of targetNode.children){
            child.classList.remove("hide");
        }
        const projectNewNameWrapper = document.createElement("div");
        projectNewNameWrapper.textContent=project.name;
        targetNode.replaceChild(projectNewNameWrapper,targetNode.firstChild);
        targetNode.classList.remove("renameProjectForm");
    });

    cancel.addEventListener("click", () => {
        input.remove();
        buttonsContainer.remove();
        for(const child of targetNode.children){
        child.classList.remove("hide");
    }
        targetNode.classList.remove("renameProjectForm");
    });

}

function addTaskEventHandler(targetNode){
    if (!targetNode.classList.contains("addTaskForm")) {
        const textCont = targetNode.textContent;
        targetNode.textContent = "";
        targetNode.classList.add("addTaskForm");

        const inputName = document.createElement("input");
        inputName.type = "text";
        inputName.classList.add("taskNameInput");
        inputName.id="taskNameInput";
        inputName.maxLength = 50;
        inputName.placeholder = "Enter Task Title";
        const labelName =document.createElement("label");
        labelName.htmlFor="taskNameInput";
        labelName.textContent="Title:"

        const inputDesc=document.createElement("textarea");
        inputDesc.classList.add("taskDescInput");
        inputDesc.id="taskDescInput";
        inputDesc.maxLength = 150;
        const labelDesc =document.createElement("label");
        labelDesc.htmlFor="taskDescInput";
        labelDesc.textContent="Description:"
        inputDesc.placeholder="Enter your description";
        inputDesc.style.resize="none";

        const inputPriority=document.createElement("select");
        inputPriority.classList.add("taskPriorityInput");
        inputPriority.id="taskPriorityInput";
        const labelPriority=document.createElement("label");
        labelPriority.textContent="Priority: "
        labelPriority.htmlFor="taskPriorityInput";
        const optionLow=document.createElement("option");
        optionLow.textContent="Low";
        
        const optionMed=document.createElement("option");
        optionMed.textContent="Med";

        const optionHigh=document.createElement("option");
        optionHigh.textContent="High";

        inputPriority.append(optionLow,optionMed,optionHigh)

        const inputDate=document.createElement("input");
        inputDate.type = "date";
        inputDate.classList.add("taskDateInput");
        const labelDate =document.createElement("label");
        labelDate.for="taskDateInput";
        labelDate.textContent="Date:"

        inputDate.addEventListener("click",()=>{
            if(inputDate.showPicker){
                inputDate.showPicker();
            }
        })

        const add = document.createElement("button");
        add.id = "taskAddButton";
        add.classList.add("taskFormButton");
        add.textContent = "Add";
        

        const cancel = document.createElement("button");
        cancel.id = "taskCancelButton";
        cancel.textContent = "Cancel";
        cancel.classList.add("taskFormButton");

        const buttonsContainer = document.createElement("div");
        buttonsContainer.classList.add("buttonsContainer");
        buttonsContainer.append(add, cancel);

        targetNode.append(labelName,inputName,labelDesc,inputDesc,labelDate,inputDate,labelPriority,inputPriority ,buttonsContainer);
        inputName.focus();


        add.addEventListener("click", (e) => {
            e.stopPropagation();
            const description=inputDesc.value;
            const title=inputName.value;
            var dueDate;
            if(inputDate.value==""){
                 dueDate="No Due Date"
            }
            else{
                 dueDate=inputDate.value;
            }
            
            const priority=inputPriority.value;
            const status=false;
            const id = crypto.randomUUID();
            const idx=program.getProjectIndexById(currentProject.id);
            const project=program.projects[idx];
            const task = project.createTask(description,title,dueDate,priority,status,id,currentProject.id);
            createTaskDom(task);
            targetNode.replaceChildren();
            targetNode.textContent = textCont;
            targetNode.classList.remove("addTaskForm");
        });

        cancel.addEventListener("click", (e) => {
            e.stopPropagation();
            targetNode.replaceChildren();
            targetNode.textContent = textCont;
            targetNode.classList.remove("addTaskForm");
        });
    }
}


function createTaskDom(task) {
    const addTaskButton = document.querySelector("#addTask");
    const tasksContainer = document.querySelector("#tasksContainer");

    const taskWrapper = document.createElement("div");
    taskWrapper.id = task.id;
    taskWrapper.classList.add("hoverable","taskItem");

    const checkButton=document.createElement("div");
    checkButton.classList.add("checkButton");

    const taskText=document.createElement("div");
    taskText.classList.add("taskText");
        const taskItemTitle=document.createElement("div");
        taskItemTitle.classList.add("taskItemTitle");
        taskItemTitle.textContent=task.title;

        const taskItemDescription=document.createElement("div");
        taskItemDescription.classList.add("taskItemDescription");
        taskItemDescription.textContent=task.description;

        taskText.append(taskItemTitle,taskItemDescription);

    const taskDate=document.createElement("div");
    taskDate.classList.add("taskDate");
    taskDate.textContent=task.dueDate;

    const taskPriority =document.createElement("div");
    taskPriority.classList.add("taskPriority");
    taskPriority.textContent=task.priority;
    switch(task.priority){
        case "Low":
            taskPriority.style.color="rgb(27, 196, 27)";
            break;
        case "Med":
            taskPriority.style.color="yellow";
            break;
        default:
            taskPriority.style.color="red";
    }

    const taskDeleteButton=document.createElement("div");
    taskDeleteButton.classList.add("taskDelete");
    taskDeleteButton.addEventListener("click", taskDeleter);

    if(task.status){
        checkButton.classList.add("checked");
        taskItemTitle.classList.add("cross");
        taskItemDescription.classList.add("cross");
    }

    checkButton.addEventListener("click",(e)=>{
        if(checkButton.classList.contains("checked")){
            checkButton.classList.remove("checked");
            task.status=false;
            taskItemTitle.classList.remove("cross");
            taskItemDescription.classList.remove("cross");
        }
        else{
            checkButton.classList.add("checked");
            task.status=true;
            taskItemTitle.classList.add("cross");
            taskItemDescription.classList.add("cross");
        }
    });

    taskWrapper.append(checkButton, taskText,taskDate,taskPriority,taskDeleteButton);

    tasksContainer.append(taskWrapper)
}
function taskDeleter(e) {
    const wrapper = e.currentTarget.closest(".taskItem");
    const task =Task.getTaskById(wrapper.id);
    const idx = program.getProjectIndexById(task.projectId);
    const project=program.projects[idx];
    project.deleteTask(wrapper.id);
    Task.deleteTaskById(wrapper.id);
    wrapper.remove();
}

function listAllTasks(){
    const tasksContainer=document.querySelector("#tasksContainer");
    const addTaskButton = document.querySelector("#addTask");
    const allTaskMenu=document.querySelector("#allTaskMenu");
    if(currentProject){
        currentProject.classList.remove("selected");
        currentProject=null;
    }
    if(currentMenu){
        currentMenu.classList.remove("selected");
        currentMenu=null;
    }
    tasksContainer.replaceChildren(addTaskButton);
    addTaskButton.classList.add("hide");
    currentMenu = allTaskMenu;
    currentMenu.classList.add("selected");
    changeTasksTitle("All tasks");

    for(const task of Task.allTasks){
        createTaskDom(task);
    }       
}

function listToday(){
    const tasksContainer=document.querySelector("#tasksContainer");
    const addTaskButton = document.querySelector("#addTask");
    const todayMenu=document.querySelector("#todayMenu");
    if(currentProject){
        currentProject.classList.remove("selected");
        currentProject=null;
    }
    if(currentMenu){
        currentMenu.classList.remove("selected");
        currentMenu=null;
    }
    tasksContainer.replaceChildren(addTaskButton);
    addTaskButton.classList.add("hide");
    currentMenu = todayMenu;
    currentMenu.classList.add("selected");
    changeTasksTitle("Today");
    for(const task of Task.allTasks){
        if (!task.dueDate || task.dueDate === "No Due Date") continue;
        if(isToday(new Date(task.dueDate+ "T00:00"))){
            createTaskDom(task);
        }
        
    }
}

function listThisWeek(){
    const tasksContainer=document.querySelector("#tasksContainer");
    const addTaskButton = document.querySelector("#addTask");
    const thisWeekMenu=document.querySelector("#thisWeekMenu");
    if(currentProject){
        currentProject.classList.remove("selected");
        currentProject=null;
    }
    if(currentMenu){
        currentMenu.classList.remove("selected");
        currentMenu=null;
    }
    tasksContainer.replaceChildren(addTaskButton);
    addTaskButton.classList.add("hide");
    currentMenu = thisWeekMenu;
    currentMenu.classList.add("selected");
    changeTasksTitle("This Week");
    for(const task of Task.allTasks){
        if (!task.dueDate || task.dueDate === "No Due Date") continue;
        if(isThisWeek(new Date(task.dueDate+ "T00:00"))){
            createTaskDom(task);
        }
        
    }
}



initEvents();