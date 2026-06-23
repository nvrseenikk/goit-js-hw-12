import{a as v,S,i}from"./assets/vendor-CucEYOFD.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&n(d)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const P="56297630-c0ac0d886aa933eba55d4d8e7",M="https://pixabay.com/api/";async function u(o,t){const e={key:P,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:15};return(await v.get(M,{params:e})).data}const f=document.querySelector(".gallery"),m=document.querySelector(".loader"),h=document.querySelector(".load-more"),q=new S(".gallery a",{captionsData:"alt",captionDelay:250});function y(o){const t=o.map(e=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${e.largeImageURL}">
          <img
            class="gallery-image"
            src="${e.webformatURL}"
            alt="${e.tags}"
          />
        </a>

        <div class="info">
          <p class="info-item"><b>Likes</b>${e.likes}</p>
          <p class="info-item"><b>Views</b>${e.views}</p>
          <p class="info-item"><b>Comments</b>${e.comments}</p>
          <p class="info-item"><b>Downloads</b>${e.downloads}</p>
        </div>
      </li>
    `).join("");f.insertAdjacentHTML("beforeend",t),q.refresh()}function B(){f.innerHTML=""}function g(){m.classList.remove("is-hidden")}function p(){m.classList.add("is-hidden")}function L(){h.classList.remove("is-hidden")}function l(){h.classList.add("is-hidden")}const $=document.querySelector(".load-more");let c="",a=1;const b=15,w=document.querySelector(".form");w.addEventListener("submit",E);$.addEventListener("click",O);async function E(o){if(o.preventDefault(),c=o.currentTarget.elements["search-text"].value.trim(),!!c){a=1,B(),l(),g();try{const t=await u(c,a);if(t.hits.length===0){i.error({message:"Sorry, there are no images matching your search query. Please, try again!"});return}y(t.hits);const e=Math.ceil(t.totalHits/b);a<e?L():(l(),i.info({message:"We're sorry, but you've reached the end of search results."}))}catch(t){console.error(t),i.error({message:"Something went wrong. Please try again."})}finally{p(),w.reset()}}}async function O(){if(c){a+=1,g(),l();try{const o=await u(c,a);y(o.hits);const t=Math.ceil(o.totalHits/b);a<t?L():(l(),i.info({message:"We're sorry, but you've reached the end of search results."}));const e=document.querySelector(".gallery-item");if(e){const n=e.getBoundingClientRect().height;window.scrollBy({top:n*2,behavior:"smooth"})}window.scrollBy({top:e.height*2,behavior:"smooth"})}catch(o){console.error(o),i.error({message:"Something went wrong. Please try again."})}finally{p()}}}
//# sourceMappingURL=index.js.map
