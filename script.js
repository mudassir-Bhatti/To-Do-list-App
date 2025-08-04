document.addEventListener("DOMContentLoaded",()=>{
    let taskInput=document.querySelector("#task-input");
    let addTaskBtn=document.querySelector("#add-task-button");
    let taskList=document.querySelector("#task-list");
    let emptyImg=document.querySelector(".empty-img");
    let toDoContainer=document.querySelector(".todos-container");

    const toggleEmptyState=()=>{
        emptyImg.style.display=taskList.children.length=== 0 ? "block":"none";
    
    }


    const addTask=(text, completed= false)=>{
        // e.preventDefault();
        const taskText= text || taskInput.value.trim();
        if(!taskText){
            return;
        }
        let li=document.createElement("li");
        li.innerHTML=`
        <input type="checkBox" class="checkBox"
        ${completed ? 'checked' : ''}  >
        <span>${taskText}</span>
        <div class="task-btns" >
        <button class="edit-btn" ><i class="ri-pencil-line"></i></button>

        <button class="delete-btn" ><i class="ri-delete-bin-6-line"></i></button>

        </div>
        `;
        taskList.appendChild(li);
        taskInput.value="";
        toggleEmptyState();
        saveTaskTolocalStorage();

        li.querySelector(".delete-btn").addEventListener("click",()=>{
            li.remove();
            toggleEmptyState();
            saveTaskTolocalStorage();
        })

        const checkBox=li.querySelector(".checkBox")

        let editBtn= li.querySelector(".edit-btn");

        if(completed){
            li.classList.add("completed");
            editBtn.disabled=true;
            editBtn.style.opacity="0.5";
            editBtn.pointerEvents="none";
        }

        checkBox.addEventListener('change',()=>{
            let isChecked=checkBox.checked;
            li.classList.toggle('completed',isChecked);
            editBtn.disabled=isChecked;
            editBtn.style.opacity=isChecked ? "0.5" : "1";
            editBtn.style.pointerEvents= isChecked ? "none" : "auto";
            saveTaskTolocalStorage();
        })



        editBtn.addEventListener("click",()=>{
            if(!checkBox.checked){
                taskInput.value=li.querySelector('span').textContent;
                li.remove();
                addTaskBtn.innerHTML="<i class='ri-check-line'></i>";
                addTaskBtn.style.fontSize="1rem"

                toggleEmptyState();
                saveTaskTolocalStorage();
            };

        })
        
        
    };
    addTaskBtn.addEventListener("click",(e)=>{
        e.preventDefault();
        addTaskBtn.innerHTML="<i class='ri-add-large-fill'></i>";
        addTask() ;

    }
               
    );

    taskInput.addEventListener("keypress",(e)=>{

        if(e.key==="Enter"){
            e.preventDefault();
            addTask();
        
        }

    })

    let saveTaskTolocalStorage =()=>{
        const tasks=Array.from(taskList.querySelectorAll('li')).map(li=>({
            text: li.querySelector('span').textContent,
            completed: li.querySelector('.checkBox').checked

        }));
        localStorage.setItem('tasks', JSON.stringify(tasks));

    };

    let LoadTaskFromLocalStorage=()=>{
        const savedTasks =JSON.parse(localStorage.getItem('tasks')) || [];
        savedTasks.forEach(({text, completed})=>addTask(text,completed));
        toggleEmptyState();
    };


    LoadTaskFromLocalStorage();




});
