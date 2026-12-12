document.getElementById("year").innerHTML = new Date().getFullYear();

function initGallery(trackId, prevBtnId, nextBtnId, galleryClass) {
    const track = document.getElementById(trackId);
    const images = track.querySelectorAll(galleryClass); 
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    
    let currentIndex = 0;

    function updatePosition() {
        images.forEach(img => img.classList.remove('center'));
        images[currentIndex].classList.add('center');

        const activeImg = images[currentIndex];
    
        const windowEl = track.parentElement; 
        
        const targetOffset = (windowEl.offsetWidth / 2) - (activeImg.offsetLeft + (activeImg.offsetWidth / 2));
        track.style.transform = `translateX(${targetOffset}px)`;
    }

    nextBtn.addEventListener('click', function(){
        if (currentIndex < images.length - 1) {
            currentIndex++;
            updatePosition();
        }
    });

    prevBtn.addEventListener('click', function(){
        if (currentIndex > 0) {
            currentIndex--;
            updatePosition();
        }
    });

    updatePosition();

    window.addEventListener('resize', updatePosition);
}

initGallery('galleryTrack', 'previous', 'next', '.gallery-img');
initGallery('galleryTrack2', 'previous2', 'next2', '.gallery-img2');