const addButton = document.getElementById('add-btn');
const todayList = document.getElementById('today-list');
const futureList = document.getElementById('future-list');
const completedList = document.getElementById('completed-list');

let todoList = JSON.parse(localStorage.getItem('todoList')) || [];

addButton.addEventListener('click', () => {
    const taskName = document.getElementById('task-name');
    const taskDate = document.getElementById('task-date');
    const taskPriority = document.getElementById('task-priority');
    if(taskName.value && taskDate.value && taskPriority.value) {
        const newTask = {
            name: taskName.value,
            date: taskDate.value,
            priority: taskPriority.value,
            completed: false,
        };
        todoList.push(newTask);
        localStorage.setItem('todoList', JSON.stringify(todoList));
        displayTasks();
    }
	taskName.value = null;
});

function displayTasks() {
	todayList.innerHTML = '';
	futureList.innerHTML = '';
	completedList.innerHTML = '';
	
	todoList.sort((task1, task2) => {
		const date1 = Date.parse(task1.date);
		const date2 = Date.parse(task2.date);
		
		if(date1 !== date2) return date1 - date2;
		
		const priorityOrder = { High: 3, Medium: 2, Low: 1 };
		return priorityOrder[task2.priority] - priorityOrder[task1.priority];
	});
	
	const todayDate = new Date().toISOString().split('T')[0];
	console.log(typeof todayDate, todayDate);
	
	todoList.forEach(task => {
		const taskElement = document.createElement('li');
    	
		if(task.completed) {
			taskElement.innerHTML = 
			`<div class="listItem">
				<div style="text-align:left; width: 25%">${task.name}</div>  
				<div style="text-align:left; width: 15%">${task.date}</div>
				<div style="text-align:left; width: 15%">Priority: ${task.priority}</div>
				<img src="./trash-2.png" onclick="deleteTask('${task.name}')">
			</div>`;
			completedList.appendChild(taskElement);
		}
		else if (task.date === todayDate) {
			taskElement.innerHTML = 
			`<div class="listItem">
				<div style="text-align:left; width: 25%">${task.name}</div>  
				<div style="text-align:left; width: 15%">${task.date}</div>
				<div style="text-align:left; width: 15%">Priority: ${task.priority}</div>
				<div>
					<img src="./check-circle.png" onclick="markAsDone('${task.name}')">
					<img src="./trash.png" onclick="deleteTask('${task.name}')">
				</div>
			</div>`;
			todayList.appendChild(taskElement);
		}
		else if (Date.parse(task.date) > Date.parse(todayDate)) {
			taskElement.innerHTML = 
			`<div class="listItem">
				<div style="text-align:left; width: 25%">${task.name}</div>  
				<div style="text-align:left; width: 15%">${task.date}</div>
				<div style="text-align:left; width: 15%">Priority: ${task.priority}</div>
				<div>
					<img src="./check-circle.png" onclick="markAsDone('${task.name}')">
					<img src="./trash.png" onclick="deleteTask('${task.name}')">
				</div>
			</div>`;
			futureList.appendChild(taskElement);
		}
  	});
}


function markAsDone(taskName) {
	for(let i = 0; i < todoList.length; i++) {
		if(todoList[i].name === taskName && todoList[i].completed === false) {
			todoList[i].completed = true;
			break;
		}
	}
	localStorage.setItem('todoList', JSON.stringify(todoList));
	displayTasks();
}


function deleteTask(taskName) {
	todoList = todoList.filter(task => task.name !== taskName);
	localStorage.setItem('todoList', JSON.stringify(todoList));
	displayTasks();
};


displayTasks();