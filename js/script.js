function toggleMenu(){const nav=document.getElementById('navMenu');if(nav)nav.classList.toggle('show');}
document.querySelectorAll('#navMenu a').forEach(link=>link.addEventListener('click',()=>{const nav=document.getElementById('navMenu');if(nav)nav.classList.remove('show');}));
const videos=document.querySelectorAll('video:not(.hero-video)');videos.forEach(video=>video.addEventListener('play',()=>videos.forEach(other=>{if(other!==video)other.pause();})));
