const palitras = document.querySelectorAll('.palitra');
const gridItems = document.querySelectorAll('.grid-item');

palitras.forEach((palitra, i) => {
    palitra.querySelectorAll('.item').forEach(item => {
        item.addEventListener('click', () => {
            const color = getComputedStyle(item).backgroundColor;

           
            if (i == 0) {
                gridItems.forEach(grid => {
                    grid.classList.add('active');
                    grid.style.backgroundColor = color;
                });
            }

            
            if (i == 1) {
                document.body.style.backgroundColor = color;
            }
        });
    });
});
