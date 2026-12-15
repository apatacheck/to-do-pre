const initialItems = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const STORAGE_KEY = "tasks";

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const templateElement = document.getElementById("to-do__item-template");
const itemTemplate = templateElement.content.querySelector(".to-do__item");

function loadTasks() {
	const savedTasks = localStorage.getItem(STORAGE_KEY);

	if (savedTasks) {
		return JSON.parse(savedTasks);
	}

	return initialItems;
}

function createItem(item) {
	const clone = itemTemplate.cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	let previousText = item;
	textElement.textContent = item;

	deleteButton.addEventListener("click", () => {
		clone.remove();
		saveTasks(getTasksFromDOM());
	});

	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		saveTasks(getTasksFromDOM());
	});

	editButton.addEventListener("click", () => {
		previousText = textElement.textContent;
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("blur", () => {
		textElement.setAttribute("contenteditable", "false");
		const trimmedText = textElement.textContent.trim();

		if (trimmedText === "") {
			textElement.textContent = previousText;
		} else {
			textElement.textContent = trimmedText;
			previousText = trimmedText;
		}

		saveTasks(getTasksFromDOM());
	});

	return clone;
}

function getTasksFromDOM() {
	const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemsNamesElements.forEach((element) => {
		tasks.push(element.textContent);
	});

	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

formElement.addEventListener("submit", (event) => {
	event.preventDefault();

	const taskText = inputElement.value.trim();

	if (taskText === "") {
		return;
	}

	listElement.prepend(createItem(taskText));
	saveTasks(getTasksFromDOM());
	inputElement.value = "";
});

const initialTasks = loadTasks();

initialTasks.forEach((item) => {
	listElement.append(createItem(item));
});