const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const filterAll = document.getElementById('filterAll');
const filterCompleted = document.getElementById('filterCompleted');
const filterUncompleted = document.getElementById('filterUncompleted');

addTaskBtn.addEventListener('click',()=>{
    const li = document.createElement('li');
    li.textContent = taskInput.value;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';

    deleteBtn.addEventListener('click',()=>li.remove());

    li.addEventListener('click',()=>li.classList.toggle('completed'));

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = '';
});


filterAll.addEventListener('click',()=>{
    taskList.querySelectorAll('li').forEach(item=>{
        item.style.display = 'flex';
    });
});

filterCompleted.addEventListener('click',()=>{
    taskList.querySelectorAll('li').forEach(item=>{
        if (item.classList.contains('completed')) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
});

filterUncompleted.addEventListener('click',()=>{
    taskList.querySelectorAll('li').forEach(item=>{
        if (!item.classList.contains('completed')) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
});