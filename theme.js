const themeToggle = document.querySelector('.btn-theme');
const  body= document.body;
const savedTheme=localStorage.getItem('theme');
console.log('Saved theme:', savedTheme);
if(savedTheme){
    body.classList.add(savedTheme);
    if(savedTheme==='dark-mode'){
        themeToggle.textContent='Light Mode';
    }else{
        themeToggle.textContent='Dark Mode';
    }
}
themeToggle.addEventListener('click', () =>{
    
    

    if (body.classList.contains('light-mode')){
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        // console.log('Saving dark-mode to localStorage');
        localStorage.setItem('theme', 'dark-mode');
        themeToggle.textContent='Light Mode';

    }else{
        body.classList.contains('dark-mode');
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        // console.log('Saving light-mode to localStorage');
        localStorage.setItem('theme', 'light-mode');
        themeToggle.textContent='Dark Mode';
    }
     

});