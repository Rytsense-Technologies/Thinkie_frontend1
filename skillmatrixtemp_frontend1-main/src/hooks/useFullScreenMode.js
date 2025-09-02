export const handleFullscreen = () => {
  const elem = document.documentElement;

  if (elem.requestFullscreen) {
    elem.requestFullscreen().catch((err) => {
      console.error(`Failed to enter fullscreen mode: ${err.message} (${err.name})`);
    });
  } else if (elem.mozRequestFullScreen) {
    // Firefox
    elem.mozRequestFullScreen();
  } else if (elem.webkitRequestFullscreen) {
    // Chrome, Safari and Opera
    elem.webkitRequestFullscreen();
  } else if (elem.msRequestFullscreen) {
    // IE/Edge
    elem.msRequestFullscreen();
  } else {
    console.log('Fullscreen API is not supported');
    // Handle fallback UI or message for browsers that do not support fullscreen API
  }
};
