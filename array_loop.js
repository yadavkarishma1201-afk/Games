let todoList=[];
 function addTodo() {
    const inputElement = document.querySelector('.js-input')
    const name = inputElement.value;
    todoList.push(name);
    console.log(todoList);

    inputElement.value = '';   // after typing it will not display it on input 
 }


 /*const list =[
    'maths',
    'englist',
     54
 ]  

  for (let i = 0; i <= list.length-1; i++){
    const value = list[i];
    console.log(i)  // op- index 
    console.log(value); 
  }*/


    const todoList = [ 
        'maths',
    'englist',
     54]

     let todoListHTML = '';
     
     for (let i = 0; i<todoList.length; i++){
        const todo = todoList[i];
        const html = `<p ${todo}> </p>`;
        todoListHTML += html;
     }
     