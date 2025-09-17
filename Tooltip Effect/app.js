document.addEventListener('DOMContentLoaded', ()=>{
    const helpTextList = [
        {
            id: 'home',
            text: 'check which page youre on, genius'
        },
        {
            id:'about',
            text: 'Mr detective over here'
        },
        {
            id: 'contact',
            text: 'Slide into them DMS'
        }
    ]

 const helpTextElm = document.querySelector('.help-text');

    for(let i = 0; i<helpTextList.length; i++){
        let btn = document.querySelector('#'+helpTextList[i].id);
        console.log(btn)

        const helpTextMaker = (j)=>{
            return()=>{
                helpTextElm.textContent = helpTextList[j].text;
            }
        }

     btn.addEventListener('mouseenter', ()=>{
        helpTextElm.textContent = helpTextList[i].text;
     })
     btn.addEventListener('mouseleave',()=>{
        helpTextElm.textContent = '';
        })
    }
    
 })