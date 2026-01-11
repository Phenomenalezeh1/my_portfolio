document.getElementById('downloadBtn').addEventListener('click', function() {

    const link = document.createElement('a');

    link.href= '\Img\Screenshot (12).png';
    link.download = 'ezehfranklin-cv.png';

    link.click()
})