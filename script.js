// =====================
// Mobile Navigation
// =====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(n =>
    n.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    })
  );
}

// =====================
// Social Media Posts - Read More Links & Image Click
// =====================
document.addEventListener('DOMContentLoaded', () => {
  // "Read more" 버튼 → 새 탭 링크
  document.querySelectorAll('.post-card .read-more').forEach(button => {
    button.addEventListener('click', function() {
      const postCard = this.closest('.post-card');
      const link = postCard.getAttribute('data-link');
      if (link) window.open(link, '_blank', 'noopener,noreferrer');
    });
  });

  // 이미지 클릭 → 새 탭 링크
  document.querySelectorAll('.post-card img').forEach(img => {
    img.addEventListener('click', function() {
      const postCard = this.closest('.post-card');
      const link = postCard.getAttribute('data-link');
      if (link) window.open(link, '_blank', 'noopener,noreferrer');
    });
    img.style.cursor = 'pointer';
  });
});

// =====================
// Smooth Scroll
// =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// =====================
// Navbar on Scroll
// =====================
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  if (window.scrollY > 100) {
    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
  } else {
    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    navbar.style.boxShadow = 'none';
  }
});

// =====================
// Section Reveal
// =====================
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(30px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});

// =====================
// Button hover micro-anim
// =====================
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('mouseenter', function () {
    this.style.transform = 'scale(1.05)';
    this.style.transition = 'transform 0.2s ease';
  });
  
  btn.addEventListener('mouseleave', function () {
    this.style.transform = 'scale(1)';
  });
});

// =====================
// Video Modal
// =====================
const videoModal = document.getElementById('videoModal');
const videoModalTitle = document.getElementById('videoModalTitle');
const videoModalPlayer = document.getElementById('videoModalPlayer');
const videoModalClose = document.querySelector('.video-modal-close');

if (videoModal && videoModalTitle && videoModalPlayer && videoModalClose) {
  // 비디오 링크 클릭 시 모달 열기
  document.querySelectorAll('.video-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const video = link.querySelector('video source');
      const title = link.querySelector('h3')?.textContent || 'Video';
      
      if (video && video.src) {
        videoModalPlayer.src = video.src;
        videoModalTitle.textContent = title;
        videoModal.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // 모달 닫기
  videoModalClose.addEventListener('click', () => {
    videoModal.classList.remove('show');
    document.body.style.overflow = '';
    videoModalPlayer.pause();
    videoModalPlayer.currentTime = 0;
  });

  // 모달 외부 클릭 시 닫기
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
      videoModal.classList.remove('show');
      document.body.style.overflow = '';
      videoModalPlayer.pause();
      videoModalPlayer.currentTime = 0;
    }
  });

  // ESC 키로 닫기
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal.classList.contains('show')) {
      videoModal.classList.remove('show');
      document.body.style.overflow = '';
      videoModalPlayer.pause();
      videoModalPlayer.currentTime = 0;
    }
  });
}

// =====================
// Project Modal
// =====================
(() => {
  const projectModal = document.getElementById('projectModal');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const projectModalContent = document.querySelector('.project-modal-content');
  const projectModalBody = document.querySelector('.project-modal-body');
  const projectModalClose = document.querySelector('.project-modal-close');

  // 프로젝트 데이터
  window.projectData = {
    'happy-pop-detail': {
      title: '해피팝 상세페이지',
      slides: [
        { src: 'assets/images/해피팝상세페이지/Artboard 1.png', title: '1. 커버' },
        { src: 'assets/images/해피팝상세페이지/Artboard 2.png', title: '2. 브랜드 스토리' },
        { src: 'assets/images/해피팝상세페이지/Artboard 3.png', title: '3. 제품 소개' },
        { src: 'assets/images/해피팝상세페이지/Artboard 4.png', title: '4. 안전성 메시지' },
        { src: 'assets/images/해피팝상세페이지/GIF/4-1.gif', title: '4-1. 안전성 메시지 애니메이션' },
        { src: 'assets/images/해피팝상세페이지/Artboard 5.png', title: '5. 인증/스펙' },
        { src: 'assets/images/해피팝상세페이지/Artboard 6.png', title: '6. 구성품 상세' },
        { src: 'assets/images/해피팝상세페이지/GIF/6-1.gif', title: '6-1. 구성품 상세 애니메이션' },
        { src: 'assets/images/해피팝상세페이지/Artboard 7.png', title: '7. 체크포인트' },
        { src: 'assets/images/해피팝상세페이지/GIF/7-1.gif', title: '7-1. 체크포인트 애니메이션' },
        { src: 'assets/images/해피팝상세페이지/Artboard 8.png', title: '8. 사용 씬' },
        { src: 'assets/images/해피팝상세페이지/Artboard 9.png', title: '9. 리뷰/소셜 프루프' }
      ]
    },
    'sns-strategy': {
      title: 'SNS 운영계획서',
      slides: [
        { src: 'assets/images/SNS 운영계획서/Artboard 1.png', title: '1. SNS 운영계획서 1' },
        { src: 'assets/images/SNS 운영계획서/Artboard 2.png', title: '2. SNS 운영계획서 2' },
        { src: 'assets/images/SNS 운영계획서/Artboard 3.png', title: '3. SNS 운영계획서 3' },
        { src: 'assets/images/SNS 운영계획서/Artboard 4.png', title: '4. SNS 운영계획서 4' },
        { src: 'assets/images/SNS 운영계획서/Artboard 5.png', title: '5. SNS 운영계획서 5' },
        { src: 'assets/images/SNS 운영계획서/Artboard 6.png', title: '6. SNS 운영계획서 6' },
        { src: 'assets/images/SNS 운영계획서/Artboard 7.png', title: '7. SNS 운영계획서 7' },
        { src: 'assets/images/SNS 운영계획서/Artboard 8.png', title: '8. SNS 운영계획서 8' }
      ]
    },
    'happy-pop-video': {
      title: '해피팝 광고영상기획서',
      slides: [
        { src: 'assets/images/해피팝광고영상기획서/Artboard 1.png', title: '1. 커버' },
        { src: 'assets/images/해피팝광고영상기획서/Artboard 2.png', title: '2. 스토리보드 1' },
        { src: 'assets/images/해피팝광고영상기획서/Artboard 3.png', title: '3. 스토리보드 2' },
        { src: 'assets/images/해피팝광고영상기획서/Artboard 4.png', title: '4. 스토리보드 3' },
        { src: 'assets/images/해피팝광고영상기획서/Artboard 5.png', title: '5. 스토리보드 4' },
        { src: 'assets/images/해피팝광고영상기획서/Artboard 6.png', title: '6. 스토리보드 5' },
        { src: 'assets/images/해피팝광고영상기획서/Artboard 7.png', title: '7. 스토리보드 6' }
      ]
    },
    'instagram-report': {
      title: '인스타 운영 및 성과보고서',
      slides: [
        { src: 'assets/images/인스타 운영 및 성과 보고서/Instagram _1.jpg', title: '1. 인스타그램 운영 현황' },
        { src: 'assets/images/인스타 운영 및 성과 보고서/Instagram _2.jpg', title: '2. 콘텐츠 전략 및 기획' },
        { src: 'assets/images/인스타 운영 및 성과 보고서/Instagram _3.jpg', title: '3. 성과 분석 및 인사이트' },
        { src: 'assets/images/인스타 운영 및 성과 보고서/Instagram _4.jpg', title: '4. 운영 전략 및 개선안' },
        { src: 'assets/images/인스타 운영 및 성과 보고서/Instagram _5.jpg', title: '5. 향후 계획 및 목표' }
      ]
    }
  };

  let currentProject = null;
  let currentSlide = 0;

  function openProjectModal(projectId) {
    const project = window.projectData[projectId];
    if (!project) return;

    currentProject = project;
    currentSlide = 0;
    projectModalTitle.textContent = project.title;

    // 모달 본문 구성
    projectModalBody.innerHTML = `
      <div class="project-viewer">
        <div class="thumbnail-sidebar" id="thumbGrid"></div>
        <div class="main-content">
          <div class="main-image-container">
            <img id="mainImage" alt="slide" />
          </div>
          <div class="viewer-controls" id="viewerControls">
            <button class="nav-btn" id="prevBtn" aria-label="Previous">‹</button>
            <div class="page-info" id="pageInfo">1 / 1</div>
            <button class="nav-btn" id="nextBtn" aria-label="Next">›</button>
          </div>
        </div>
      </div>
    `;

    projectModal.classList.add('show');
    document.body.style.overflow = 'hidden';
    initSlideViewer();
  }

  function initSlideViewer() {
    const mainImage = document.getElementById('mainImage');
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const thumbGrid = document.getElementById('thumbGrid');

    if (!mainImage || !pageInfo || !prevBtn || !nextBtn || !thumbGrid) return;

    const allSlides = currentProject.slides;

    function renderThumbnails() {
      thumbGrid.innerHTML = '';
      allSlides.forEach((slide, idx) => {
        const item = document.createElement('div');
        item.className = 'thumbnail-item' + (idx === currentSlide ? ' active' : '');
        item.innerHTML = `
          <img src="${slide.src}" alt="thumb ${idx + 1}">
          <div class="thumbnail-title">${slide.title || '페이지 ' + (idx + 1)}</div>
        `;
        item.addEventListener('click', () => goTo(idx));
        thumbGrid.appendChild(item);
      });
    }

    function updateViewer() {
      const slide = allSlides[currentSlide];
      mainImage.src = slide.src;
      pageInfo.textContent = `${currentSlide + 1} / ${allSlides.length}`;
      prevBtn.disabled = currentSlide === 0;
      nextBtn.disabled = currentSlide === allSlides.length - 1;
      renderThumbnails();
    }

    function goTo(idx) {
      currentSlide = idx;
      updateViewer();
    }

    function next() {
      if (currentSlide < allSlides.length - 1) {
        goTo(currentSlide + 1);
      }
    }

    function prev() {
      if (currentSlide > 0) {
        goTo(currentSlide - 1);
      }
    }

    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    updateViewer();
  }

  function closeProjectModal() {
    projectModal.classList.remove('show');
    document.body.style.overflow = '';
  }

  // 모달 닫기
  projectModalClose?.addEventListener('click', closeProjectModal);
  projectModal.addEventListener('click', e => {
    if (e.target === projectModal) closeProjectModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && projectModal.classList.contains('show')) closeProjectModal();
  });

  // 프로젝트 버튼 이벤트 리스너
  document.addEventListener('DOMContentLoaded', () => {
    const viewProjectBtns = document.querySelectorAll('.view-project-btn');
    
    viewProjectBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const projectItem = btn.closest('.project-item');
        if (!projectItem) return;
        
        const projectId = projectItem.getAttribute('data-project');
        if (!projectId) return;
        
                  // 상세페이지는 새 창으로, 나머지는 모달로
          if (projectId === 'happy-pop-detail') {
            // 해피팝 상세페이지는 새 창으로 열기 (썸네일 없이 스크롤)
            const project = window.projectData?.[projectId];
            if (project) {
              const newWindow = window.open('', '_blank', 'width=1200,height=800,scrollbars=yes,resizable=yes');
              newWindow.document.write(`
                <!DOCTYPE html>
                <html class="happy-pop-detail-modal">
                <head>
                  <meta charset="UTF-8">
                  <title>${project.title}</title>
                  <style>
                    body {
                      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif !important;
                      background: #f5f5f5 !important;
                      color: #2c2c2c !important;
                      line-height: 1.6 !important;
                      padding: 20px !important;
                      margin: 0 !important;
                    }
                    .header { 
                      text-align: center !important; 
                      margin-bottom: 40px !important; 
                      padding: 30px !important; 
                      background: #e8f4f8 !important; 
                      border-radius: 15px !important;
                      border: 2px solid #d1e7dd !important;
                      box-shadow: 0 4px 20px rgba(0,0,0,0.1) !important;
                    }
                    .header h1 { 
                      font-size: 2.5rem !important; 
                      margin-bottom: 15px !important; 
                      color: #2c2c2c !important;
                      font-weight: 700 !important;
                    }
                    .header p { 
                      font-size: 1.1rem !important; 
                      color: #666 !important;
                      margin: 0 !important;
                      opacity: 1 !important;
                    }
                    .content { max-width: 900px !important; margin: 0 auto !important; }
                    .section { margin-bottom: 40px !important; }
                    .section h2 { 
                      font-size: 2rem !important; 
                      margin-bottom: 30px !important; 
                      text-align: center !important; 
                      color: #2c2c2c !important;
                      font-weight: 600 !important;
                    }
                    .all-content {
                      display: flex !important; 
                      flex-direction: column !important;
                      background: #ffffff !important;
                      border: 2px solid #e0e0e0 !important; 
                      border-radius: 15px !important;
                      padding: 0 !important; 
                      max-width: 900px !important; 
                      margin: 0 auto !important;
                      box-shadow: 0 8px 30px rgba(0,0,0,0.12) !important;
                    }
                    .image-item { 
                      text-align: center !important; 
                      transition: all .3s !important; 
                      width: 100% !important; 
                      margin-bottom: 0 !important;
                      padding: 0 !important;
                      background: #fafafa !important;
                      border-radius: 12px !important;
                      border: 1px solid #f0f0f0 !important;
                    }
                    .image-item:hover { 
                      transform: translateY(-5px) !important; 
                      box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important;
                      background: #ffffff !important;
                    }
                    .image-item img {
                      width: 100% !important; 
                      max-width: 100% !important; 
                      height: auto !important;
                      border-radius: 12px !important; 
                      box-shadow: 0 8px 25px rgba(0,0,0,0.15) !important;
                      border: 1px solid #e8e8e8 !important;
                      margin: 0 !important;
                      padding: 0 !important;
                      display: block !important;
                    }
                    .close-btn {
                      position: fixed !important; 
                      top: 30px !important; 
                      right: 30px !important;
                      background: #282928 !important; 
                      color: #ffffff !important; 
                      border: none !important;
                      padding: 15px 30px !important; 
                      border-radius: 30px !important; 
                      font-size: 1.1rem !important; 
                      cursor: pointer !important;
                      font-weight: 600 !important; 
                      transition: all .3s !important; 
                      box-shadow: 0 6px 20px rgba(0,0,0,0.25) !important;
                      z-index: 1000 !important;
                    }
                    .close-btn:hover { 
                      background: #515150 !important; 
                      transform: scale(1.05) !important;
                      box-shadow: 0 8px 25px rgba(0,0,0,0.3) !important;
                    }
                    @media (max-width: 768px) {
                      .header h1 { font-size: 2rem !important; }
                      .content { padding: 0 !important; }
                      body { padding: 15px !important; }
                      .all-content { padding: 25px !important; }
                      .image-item { padding: 15px !important; margin-bottom: 20px !important; }
                    }
                  </style>
                </head>
                <body>
                  <button class="close-btn" onclick="window.close()">닫기</button>
                  <div class="header">
                    <h1>${project.title}</h1>
                    <p>브랜드 스토리와 제품 정보를 담은 상세페이지 디자인</p>
                  </div>
                  <div class="content">
                    <div id="slides" class="section">
                      <h2>상세페이지</h2>
                      <div class="all-content">
                        ${project.slides.map(slide => `
                          <div class="image-item">
                            <img src="${slide.src}" alt="${slide.title}" loading="lazy">
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  </div>
                </body>
                </html>
              `);
              newWindow.document.close();
            }
          } else {
            // 다른 프로젝트는 모달로 열기
            openProjectModal(projectId);
          }
      });
    });
  });
})();

// =====================
// Portfolio Video Title Box Styling
// =====================
document.addEventListener('DOMContentLoaded', () => {
  // 영상 제목 박스 스타일 적용
  document.querySelectorAll('.video-title-box').forEach(el => {
    el.style.setProperty('background', 'rgba(255,255,255,0.85)', 'important');
    el.style.setProperty('color', '#111', 'important');
    el.style.setProperty('border', '1px solid rgba(0,0,0,0.08)', 'important');
    el.style.setProperty('box-shadow', '0 6px 16px rgba(0,0,0,0.1)', 'important');
    el.style.setProperty('border-radius', '8px', 'important');
    el.style.setProperty('padding', '6px 12px', 'important');
    el.style.setProperty('text-align', 'center', 'important');
    el.style.setProperty('z-index', '9999', 'important');
  });

  // 썸네일 호버 효과 제거
  const killDarkHover = document.createElement('style');
  killDarkHover.textContent = `
    .portfolio-item:hover .portfolio-thumbnail img,
    .portfolio-thumbnail:hover img,
    .portfolio-item:hover video {
      filter: none !important;
      opacity: 1 !important;
    }
    .portfolio-thumbnail::after { display: none !important; }
  `;
  document.head.appendChild(killDarkHover);
});