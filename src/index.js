import "./style.css";
import Program from "./program.js";

const program = new Program();
let currentProject=null;
function initEvents(){
    const addProjectButton=document.querySelector("#addProjectButton");

    addProjectButton.addEventListener("click",(event)=>{
        addProjectEvent(event.target)
    })
}


function addProjectEvent(targetNode){
    if(!targetNode.classList.contains("addProjectForm"))
    {
        const textCont=targetNode.textContent;
        targetNode.textContent="";
        targetNode.classList.add("addProjectForm");

        const input = document.createElement("input");
        input.type="text";
        input.id="projectNameInput";
        input.maxlength=20;

        const add = document.createElement("button");
        add.id="projectAddButton";
        add.classList.add("projectFormButton");

        //if statement here
        input.placeholder="Enter Project Name";

        
        //here
        add.textContent="Add";
        if(targetNode.id=="addProjectButton"){
            input.placeholder="Enter Project Name";

            add.textContent="Add";
        }
        


        const cancel = document.createElement("button");
        cancel.id="projectCancelButton";
        cancel.textContent="Cancel";
        cancel.classList.add("projectFormButton");

        const buttonsContainer =document.createElement("div");
        buttonsContainer.id="buttonsContainer";
        buttonsContainer.append(add,cancel);

        targetNode.append(input,buttonsContainer);
        input.focus();
        add.addEventListener("click",()=>{
            const project=program.createProject(input.value,crypto.randomUUID());
            createProjectDom(project);
            targetNode.replaceChildren();
            targetNode.textContent=textCont;
            targetNode.classList.remove("addProjectForm");
        });

        cancel.addEventListener("click",()=>{
            targetNode.replaceChildren();
            targetNode.textContent=textCont;
            targetNode.classList.remove("addProjectForm");
        });
    }
}

function createProjectDom(project){
    const addProjectButton=document.querySelector("#addProjectButton");
    const projectsMenu=document.querySelector("#projectsMenu");
    const projectWrapper=document.createElement("div");
    projectWrapper.id=project.id;
    

    const projectNameWrapper = document.createElement("div");
    projectNameWrapper.textContent=project.name;
    projectWrapper.classList.add("projectItem","hoverable");


    const dropdown= document.createElement("div");
    dropdown.classList.add("dropdown");

    const modifyButton=document.createElement("div");
    modifyButton.classList.add("modifyButton");

    const dropdownContent=document.createElement("div");
    dropdownContent.classList.add("dropdownContent");
    
    const projectRename =document.createElement("div");
    projectRename.classList.add("projectRename","dropdownButton")
    projectRename.textContent="Rename";

    const projectDelete =document.createElement("div");
    projectDelete.classList.add("projectDelete","dropdownButton");
    projectDelete.textContent="Delete";

    projectWrapper.addEventListener("click",(e)=>{
        projectSelect(e.currentTarget);
    });



    projectDelete.addEventListener("click",(e)=>{
        const wrapper = e.target.parentNode.parentNode.parentNode;
        program.deleteProject(wrapper.id);
        wrapper.remove();
    });

    dropdownContent.append(projectRename,projectDelete);
    dropdown.append(modifyButton,dropdownContent);

    projectWrapper.append(projectNameWrapper,dropdown);
    // projectsMenu.append(projectWrapper);
    addProjectButton.after(projectWrapper);
}

function projectSelect(projectItem){
    if(currentProject){
        currentProject.classList.remove("selected");
    }
    currentProject=projectItem;
    currentProject.classList.add("selected");
    updateMain(projectItem.id);
}


function updateMain(id){
    const tasksTitle=document.querySelector("#tasksTitle");
    const tasksContainer=document.querySelector("#tasksContainer");

    const index = program.getProjectIndexById(id);

    tasksTitle.replaceChildren();
    const taskTitleWrapper = document.createElement("div");
    taskTitleWrapper.id="taskTitleWrapper";

    if(index!=-1){
    const project = program.projects[index];
    taskTitleWrapper.textContent=project.name;
    }
    else{
        //replace this once the home section is implemented
        taskTitleWrapper.textContent="dummy for now";
        currentProject=null;
    }
    tasksTitle.append(taskTitleWrapper);

}



initEvents();