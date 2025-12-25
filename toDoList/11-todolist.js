const todoList =  [
    {name :'make dinner',
    dueDate : '2022-12-22'
    }, 
    { name :'wash dishes',
    dueDate : '2022-12-22'
    }];
rendertodoList();

function rendertodoList()
{

let todoListHTML = '';

for(let i = 0;i < todoList.length;i++)
{
    const todoObject = todoList[i];
    //const name = todoObject.name;
    //const dueDate = todoObject.dueDate;

    const {name , dueDate} = todoObject;

    const html = `
    <div>${name} </div>
       <div> ${dueDate} </div>
        <button onclick = "
         todoList.splice(${i},1);
         rendertodoList();
        " class = "delete-todo-button">Delete</button> 
    `;//genrating the html 
    todoListHTML += html;

}


document.querySelector('.js-todo-List').innerHTML 
= todoListHTML; // put everything into div element 
// and make it show onto the page
}

function addTodo()
{
    const inputElement = 
    document.querySelector('.js-name-input');//using placeholder in js

    const name = inputElement.value;//getting out the value from placeholder to console.

    const dateInputElement = document.querySelector(
        '.js-due-date-input');

    const dueDate = dateInputElement.value;


    todoList.push(
        {//name : name,
    //dueDate: dueDate
    name,
    dueDate});

    

    inputElement.value = ''; //after adding the string to console
    // ..it will make placeholder empty

    rendertodoList();// to display the list after adding it on the page.
}




