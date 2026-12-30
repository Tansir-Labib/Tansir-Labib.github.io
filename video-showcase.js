(() => {
  const videos = [
    {id:'TcF_jHFgS_E',title:'300K PC Build Guide 2025 | Ft. ASUS TUF BTF',label:'Themed build',featured:true,credit:'Built by me · project-managed'},
    {id:'Yqs1O5NMJKw',title:'All Gigabyte PC Build ft. Z890 UD @AORUSBD',label:'Sponsored build',featured:true,credit:'Sponsored work · built by me · project-managed'},
    {id:'P3MrEnFZCuE',title:'Extreme Liquid Cooled PC Build | Ryzen 9 9950X3D + RTX 5090',label:'Liquid-cooled build',featured:true,credit:'Built by me · project-managed'},
    {id:'FGUf2r7buKQ',title:'100K PC Build Guide 2026 | কম বাজেটে সব কাজের জন্য পারফেক্ট',label:'On-camera host',featured:true,credit:'Hosted on camera · technical build guide'},
    {id:'aSl8mW5_7U8',title:'45K eSports Gaming PC Build Guide ft. Ryzen 7 5700X & RX580 Ninja',label:'Sponsored content'},
    {id:'8qpm7eiwR2k',title:'322K PC BUILD GUIDE ft. RTX 5070 Ti'},
    {id:'R7NwNhkZkUE',title:'HSC SPECIAL 60K PC BUILD | RYZEN 5 5600 & RTX 3050'},
    {id:'JBvpjF-PBBw',title:'78K SPECIAL PC BUILD GUIDE 2025 ft. RTX 5050'},
    {id:'g6zHjk8dROY',title:'১ মিলিয়ন টাকার Gaming & Editing পিসি | Ft. 9950X3D + RTX 5090 Astral'},
    {id:'6-WjF0nnl1Y',title:'187K PC Build ft. Ryzen 9 9900X & RTX 5060'},
    {id:'AGWMtoR4_sw',title:'23K PC Build Guide ft. Ryzen 5 3400G'},
    {id:'mtFmRzHABAE',title:'54K PC Build Guide 2025 | ft. Gigabyte B760M D3HP'},
    {id:'Rrqfz9WYBqo',title:'A PC Build That You Can\'t Afford 🔥 | AMD 9950X3D + Astral RTX 5090'},
    {id:'EN9zWCY06iM',title:'190K Pink Pookie PC Build for a Designer | Ft. 5060ti Polar Fox'},
    {id:'4BJYhj7ttfs',title:'YouTube Rewind 2025 | PC Builder Bangladesh',label:'Contributor · one segment'},
    {id:'iOgQdYtBlpc',title:'Stranger Things Themed PC Build ft. Ryzen 7 7700 & RX 9070 Red Devil',label:'Themed build'},
    {id:'hL2E1gIvjSw',title:'আরো একটি intel সমাচার । Intel core i7-14700K'},
    {id:'EGaVwQZyg0Q',title:'শীতের স্পেশাল উষ্ণতা (Intel) বিল্ড | Intel Core Ultra 9 285k + RX 9060'},
    {id:'5HxOJtoImyE',title:'২ লাখ ৪০ হাজার টাকার @corsair Gaming PC | Ryzen 7 9800X3D + RTX5060'},
    {id:'FWivQCBM5Y0',title:'500K Beast PC | Ryzen 7 9800X3D + RTX 5080'},
    {id:'IiYQg5WSCoQ',title:'Mini-ITX Build | Ryzen 5 8400F & RTX 5050'},
    {id:'1p8ZXur3xqI',title:'একটি উচ্চমার্গীয় পিসি বিল্ড । ৯৬জিবি গ্রাফিক্স কার্ড?'},
    {id:'OJyV2-UVNDQ',title:'মধ্যবিত্তের PC Build Guide Ft. 5700G | ৫০ হাজার টাকায় Starter PC Build🔥',label:'Host'},
    {id:'NEChnbaO6Xw',title:'Editor Got a MONSTER 8K PC | Optimized PC for Premiere Pro & DaVinci Resolve',label:'Vlog-style host'},
    {id:'pNftOUN7MHo',title:'ASMR Nostalgic Workstation PC Build - Intel Xeon + Dual GPU',label:'ASMR'},
    {id:'495ESLxtc2A',title:'১০,০০,০০০ টাকার A.I. Researcher PC ft. Manli Gallardo RTX 5090'},
    {id:'h79vfx_bZzI',title:'6 Builders, 2 Challenges, 1 Winner | কে জিতবে পিসি বিল্ড কম্পিটিশন?',label:'PC build battle'}
  ];

  const root = document.getElementById('videoWork');
  if (!root) return;
  const featuredHost = root.querySelector('#featuredVideos');
  const catalogHost = root.querySelector('#videoCatalog');
  const featured = videos.filter(video => video.featured);
  const catalog = videos.filter(video => !video.featured);

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const watchUrl = id => `https://youtu.be/${encodeURIComponent(id)}`;
  const poster = video => `<button class="vw-poster" type="button" data-video-play="${escapeHtml(video.id)}" aria-label="Play ${escapeHtml(video.title)}"><img src="https://img.youtube.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg" alt="" loading="lazy" decoding="async"><span class="vw-play">Play video</span></button>`;
  const card = (video, compact=false) => `<article class="vw-card${compact?' vw-card-compact':''}"><div class="vw-frame" data-video-frame="${escapeHtml(video.id)}">${poster(video)}</div><div class="vw-info"><span class="vw-label">${escapeHtml(video.label || 'Video work')}</span><h4>${escapeHtml(video.title)}</h4>${video.credit ? `<p class="vw-credit">${escapeHtml(video.credit)}</p>` : ''}<a class="vw-link" href="${watchUrl(video.id)}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div></article>`;

  featuredHost.innerHTML = featured.map(video => card(video)).join('');
  catalogHost.innerHTML = catalog.map(video => card(video, true)).join('');
  const archiveCount = root.querySelector('[data-archive-count]');
  if (archiveCount) archiveCount.textContent = `${catalog.length} more`;
  const totalCount = root.querySelector('[data-total-count]');
  if (totalCount) totalCount.textContent = `${featured.length} featured · ${videos.length} videos`;

  root.addEventListener('click', event => {
    const button = event.target.closest('[data-video-play]');
    if (!button) return;
    const video = videos.find(item => item.id === button.dataset.videoPlay);
    const frame = button.closest('[data-video-frame]');
    if (!video || !frame) return;
    root.querySelectorAll('.vw-frame iframe').forEach(iframe => {
      const parent = iframe.closest('[data-video-frame]');
      const previous = videos.find(item => item.id === parent?.dataset.videoFrame);
      if (previous) parent.innerHTML = poster(previous);
    });
    frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0" title="${escapeHtml(video.title)}" loading="eager" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  });
})();
