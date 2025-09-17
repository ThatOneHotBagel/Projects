document.addEventListener('DOMContentLoaded', ()=>{
    const helpTextList = [
        {
            id: 'home',
            text: 'already here, ya dumdum'
        },
        {
            id: 'about',
            text: 'Broski mad suspicious, huh?'
        },
        {
            id: 'contact',
            text: 'slide into my DMs bb'
        }
    ]
    const helpText = document.querySelector('.help-text')
    for(var i = 0; i< helpTextList.length; i++){
        let btn= document.querySelector('#s{helpTextList[i].id}');

        console.log(btn,helpTextList.lenght)

        const hoverCreator = (i)=>{
            helpText.textContent = helpTextList[i].text;
        }
    }

    btn.addEventListener('mouseenter', hoverCreator(i));

    btn.addEventListener('mouseleave', ()=>{
        helpText.textContent = '';
    });
})