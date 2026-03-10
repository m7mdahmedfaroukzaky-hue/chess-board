
const board = document.getElementById('board');


board.addEventListener('contextmenu', function(event) {

    event.preventDefault();


    if (event.target.classList.contains('square_white') || 
        event.target.classList.contains('square_black')) {
        

        event.target.classList.toggle('highlight-red');
    }
});

document.addEventListener('click', function(event) {

    const highlightedSquares = document.querySelectorAll('.highlight-red');
    

    highlightedSquares.forEach(function(square) {
        square.classList.remove('highlight-red');
    });
});