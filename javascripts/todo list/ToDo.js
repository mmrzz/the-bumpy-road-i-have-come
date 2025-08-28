const todoList = JSON.parse(localStorage.getItem("todoList")) || [];

showTodoList();

function showTodoList() {
	let totalHtml = ``;
	for (let i = 0; i < todoList.length; i++) {
		const todoObject = todoList[todoList.length - i - 1];
		const { name } = todoObject;
		const { dueDate } = todoObject;

		const html = `
        <div>${name}</div>
        <div>${dueDate}</div>
        <button class="delete-button" onclick="
            todoList.splice(${i}, 1);
            showTodoList();
        ">Delete</button>
        `;
		totalHtml += html;
	}

	document.querySelector(".js-list").innerHTML = totalHtml;
}

function addToDo() {
	const inputElement = document.querySelector(".js-input");
	let name = inputElement.value;

	const inputDateElement = document.querySelector(".js-dueDate");
	let dueDate = inputDateElement.value;

	if (name) {
		todoList.push({
			name,
			dueDate,
		});

		inputElement.value = "";

		localStorage.setItem("todoList", JSON.stringify(todoList));

		showTodoList();
	}
}
