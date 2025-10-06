
let imageWrapper = Array.from(document.querySelectorAll('.image_wrapper img'));
let previewBody = document.querySelector('.preview_body');
let close = document.querySelector('.close-btn');
let previewImg = document.querySelector('.preview_image img');
let right = document.querySelector('.right_arrow');
let left = document.querySelector('.left_arrow');

imageWrapper.map((item, index) => {
    item.addEventListener('click', function () {
        previewBody.classList.add('active_body');
        previewImg.src = imageWrapper[index].src
        right.addEventListener('click', function () {
            index++
            if (imageWrapper.length == index) {
                index = 0
            }
            previewImg.src = imageWrapper[index].src
        })
        left.addEventListener('click', function () {
            index--
            if (index< 0) {
                index = imageWrapper.length - 1
            }
            previewImg.src = imageWrapper[index].src
        })
    })
})

close.addEventListener('click', function () {
    previewBody.classList.remove('active_body');
});
