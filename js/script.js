const burger_btn = document.querySelector('.buttonheader_span');
const mobile_menu = document.querySelector('.mobile_menu');
const close_menu = document.querySelector('.stl_btn');

burger_btn.addEventListener('click', show_Menu);
close_menu.addEventListener('click', close_Menu);

function show_Menu() {
    mobile_menu.style.display = 'flex';
}

function close_Menu(){
    mobile_menu.style.display = 'none';
}

// let my_name = 'Test'

// for(index = 0;index < my_name.length; index++){
//     if(my_name[index] === 'e'){
//         console.log(1);
//     }
// }
