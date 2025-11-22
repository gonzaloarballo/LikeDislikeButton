document.addEventListener('DOMContentLoaded', () => {
    const leftHalf = document.querySelector('.left-half');
    const rightHalf = document.querySelector('.right-half');

    const likeIcon = leftHalf.querySelector('.material-icons');
    const likeCounter = leftHalf.querySelector('.reaction-counter');

    const dislikeIcon = rightHalf.querySelector('.material-icons');
    const dislikeCounter = rightHalf.querySelector('.reaction-counter');

    leftHalf.addEventListener('click', () => {
        const isLiked = likeIcon.textContent === 'thumb_up_alt';
        
        if (isLiked) {
            likeIcon.textContent = 'thumb_up_off_alt';
            likeCounter.textContent = '0';
        } else {
            likeIcon.textContent = 'thumb_up_alt';
            likeCounter.textContent = '1';

            dislikeIcon.textContent = 'thumb_down_off_alt';
            dislikeCounter.textContent = '0';
        };
    });

    rightHalf.addEventListener('click', () => {
        const isDisliked = dislikeIcon.textContent === 'thumb_down_alt';

        if (isDisliked) {
            dislikeIcon.textContent = 'thumb_down_off_alt';
            dislikeCounter.textContent = '0';
        } else {
            dislikeIcon.textContent = 'thumb_down_alt';
            dislikeCounter.textContent = '1';

            likeIcon.textContent = 'thumb_up_off_alt';
            likeCounter.textContent = '0';
        };
    });
});