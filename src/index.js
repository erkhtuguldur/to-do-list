import "./style.css";
import Program from "./program.js";

const program = new Program();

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
        input.placeholder="Enter Project Name";

        const add = document.createElement("button");
        add.id="projectAddButton";
        add.textContent="Add";
        add.classList.add("projectFormButton");


        const cancel = document.createElement("button");
        cancel.id="projectCancelButton";
        cancel.textContent="Cancel";
        cancel.classList.add("projectFormButton");

        targetNode.append(input,add,cancel);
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
    const projectsMenu=document.querySelector("#projectsMenu");
    const projectWrapper=document.createElement("div");
    projectWrapper.id=project.id;
    projectWrapper.textContent=project.name;
    projectWrapper.classList.add("projectItem","hoverable");

    const projectNameWrapper = document.createElement("div");
    projectNameWrapper.textContent+=("•");
    const projectModifyButtonWrapper = document.createElement("div");

    projectWrapper.append(projectNameWrapper,projectModifyButtonWrapper);
    projectsMenu.append(projectWrapper);
}

initEvents();