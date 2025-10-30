console.log('Try to hover on one of the links.');

Array.from(document.getElementsByClassName('nav-items')).forEach(element => {
    element.addEventListener('mouseover', () => {
        console.log(`This is the ${element.textContent} link.`);
    });
});

function redirectPage(url){
    window.location.href = url;
}