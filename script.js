document.addEventListener('DOMContentLoaded', () => {
    const videoPlayer = document.getElementById('videoPlayer');
    const videoUrlInput = document.getElementById('videoUrl');
    const loadButton = document.getElementById('loadButton');

    loadButton.addEventListener('click', () => {
        const videoUrl = videoUrlInput.value.trim();
        if (videoUrl) {
            videoPlayer.src = videoUrl;
            videoPlayer.load();
            videoPlayer.play().catch(error => {
                console.error('Error trying to play the video:', error);
                alert('Could not play the video. Please check the URL and browser console for more details.');
            });
        } else {
            alert('Please enter a video URL.');
        }
    });

    videoPlayer.addEventListener('error', (e) => {
        let errorMessage = 'An unknown error occurred.';
        if (videoPlayer.error) {
            switch (videoPlayer.error.code) {
                case videoPlayer.error.MEDIA_ERR_ABORTED:
                    errorMessage = 'The video playback was aborted.';
                    break;
                case videoPlayer.error.MEDIA_ERR_NETWORK:
                    errorMessage = 'A network error caused the video download to fail.';
                    break;
                case videoPlayer.error.MEDIA_ERR_DECODE:
                    errorMessage = 'The video playback was aborted due to a corruption problem or because the video used features your browser did not support.';
                    break;
                case videoPlayer.error.MEDIA_ERR_SRC_NOT_SUPPORTED:
                    errorMessage = 'The video could not be loaded, either because the server or network failed or because the format is not supported.';
                    break;
                default:
                    errorMessage = 'An unknown error occurred.';
                    break;
            }
        }
        alert(`Error: ${errorMessage}`);
    });
});
