/* ==========================================================================
   CloudCertia Books - Application Logic (app.js)
   ========================================================================== */

const CLOUD_BOOKS_DATA = [
  {
    id: 'aws-saa',
    title: 'AWS Solutions Architect Associate',
    subTitle: 'Ultimate SAA-C03 Pass Guide',
    examCode: 'SAA-C03',
    author: 'David Cloud, AWS Golden Jacket',
    provider: 'AWS',
    badgeClass: 'bestseller',
    badgeText: 'Bestseller',
    rating: 4.9,
    reviewsCount: 18450,
    price: 29.99,
    originalPrice: 39.99,
    format: 'PDF + EPUB + Audio',
    pages: 520,
    publisher: 'CloudCertia Press',
    releaseYear: 2026,
    icon: 'fa-brands fa-aws',
    iconColor: 'var(--provider-aws)',
    bgGradient: 'linear-gradient(145deg, #0f172a, #1e293b)',
    borderColor: 'var(--provider-aws)',
    synopsis: 'Master the AWS Certified Solutions Architect Associate (SAA-C03) exam on your first attempt. Includes 500+ scenario questions, high-availability architecture diagrams, VPC networking blueprints, IAM security rules, and S3/EBS storage cheat sheets.',
    cheatSheet: '🔑 SAA-C03 Key Exam Takeaways:\n• S3 Standard-IA has a 30-day min storage duration charge.\n• ALB operates at Layer 7 (HTTP/HTTPS) with path-based routing; NLB operates at Layer 4 (TCP/UDP) for ultra-high performance & static IPs.\n• Aurora Multi-AZ replication is synchronous across 3 AZs (6 copies of data).\n• DynamoDB DAX is an in-memory cache providing microsecond response times.',
    sampleQuestions: [
      { q: 'A company needs an in-memory caching layer for DynamoDB that requires sub-millisecond latency. Which AWS service should you recommend?', a: 'Amazon DynamoDB Accelerator (DAX)' },
      { q: 'Which S3 storage class is best suited for data that is accessed infrequently but requires immediate retrieval without latency?', a: 'S3 Standard-Infrequent Access (S3 Standard-IA)' }
    ],
    sampleAudioTime: 180,
    reviews: [
      { user: 'Sarah Jenkins (Passed SAA-C03 with 890/1000)', rating: 5, date: '3 days ago', text: 'Passed on my first try! The scenario question explanations and VPC cheat sheets were identical to the real exam topics.' },
      { user: 'Alex V., Cloud Engineer', rating: 5, date: '1 week ago', text: 'The audio crash course audio notes were perfect for listening during my commute.' }
    ]
  },
  {
    id: 'azure-az305',
    title: 'Azure Solutions Architect Expert',
    subTitle: 'AZ-305 Architecture Masterclass',
    examCode: 'AZ-305',
    author: 'Elena Rostova, Azure MVP',
    provider: 'Azure',
    badgeClass: 'editor',
    badgeText: 'Editor\'s Pick',
    rating: 4.8,
    reviewsCount: 9820,
    price: 31.50,
    originalPrice: 42.00,
    format: 'PDF + EPUB + Simulator',
    pages: 480,
    publisher: 'Microsoft Press Certified',
    releaseYear: 2026,
    icon: 'fa-brands fa-microsoft',
    iconColor: 'var(--provider-azure)',
    bgGradient: 'linear-gradient(145deg, #0b192c, #1e3a8a)',
    borderColor: 'var(--provider-azure)',
    synopsis: 'Comprehensive study guide for Azure AZ-305. Covers enterprise infrastructure design, Azure AD / Entra ID governance, Business Continuity & Disaster Recovery (BCDR), SQL Managed Instance, and Azure Kubernetes Service (AKS) design patterns.',
    cheatSheet: '🔑 AZ-305 Key Exam Takeaways:\n• Azure Front Door provides global HTTP load balancing with WAF & SSL offloading.\n• Cosmos DB Strong consistency guarantees linearizability (most expensive, highest latency).\n• Azure Key Vault with Private Endpoints ensures secrets never traverse public internet.\n• Use Azure Policy with DeployIfNotExists for automated compliance governance.',
    sampleQuestions: [
      { q: 'Which Azure Cosmos DB consistency level provides the highest consistency with zero dirty reads and guaranteed ordering?', a: 'Strong Consistency' }
    ],
    sampleAudioTime: 195,
    reviews: [
      { user: 'Marcus Vance, Solutions Lead', rating: 5, date: '5 days ago', text: 'Invaluable BCDR decision trees. Score: 875/1000!' }
    ]
  },
  {
    id: 'gcp-pca',
    title: 'Google Cloud Professional Architect',
    subTitle: 'GCP-PCA Case Study Guide',
    examCode: 'GCP-PCA',
    author: 'Kaelen Thorne, Google Developer Expert',
    provider: 'GCP',
    badgeClass: 'new',
    badgeText: '2026 Edition',
    rating: 4.9,
    reviewsCount: 7210,
    price: 32.00,
    originalPrice: 40.00,
    format: 'PDF + EPUB + Case Studies',
    pages: 540,
    publisher: 'Cloud Native Tech',
    releaseYear: 2026,
    icon: 'fa-brands fa-google',
    iconColor: 'var(--provider-gcp)',
    bgGradient: 'linear-gradient(145deg, #1a101f, #2a1b3d)',
    borderColor: 'var(--provider-gcp)',
    synopsis: 'Master the 4 official GCP case studies (EHR Healthcare, Mountkirk Games, TerramEarth, Helicopter Racing League). Deep dive into BigQuery, Anthos hybrid cloud, Cloud Spanner global SQL, and VPC Peering.',
    cheatSheet: '🔑 GCP-PCA Key Exam Takeaways:\n• Cloud Spanner provides globally distributed SQL with ACID transactions and 99.999% availability.\n• BigQuery slot reservation is best for predictable enterprise batch query costs.\n• Cloud Interconnect Dedicated provides 10Gbps/100Gbps private fiber connection to GCP pop.',
    sampleQuestions: [
      { q: 'Which GCP database provides global SQL relational transactions with 5 nines (99.999%) availability?', a: 'Cloud Spanner' }
    ],
    sampleAudioTime: 210,
    reviews: [
      { user: 'Dr. Samuel Chen', rating: 5, date: '1 week ago', text: 'The breakdown of Mountkirk Games and EHR case studies saved me on the exam!' }
    ]
  },
  {
    id: 'cncf-cka',
    title: 'Certified Kubernetes Administrator',
    subTitle: 'CKA Hands-On Terminal Guide',
    examCode: 'CKA-2026',
    author: 'Lyra Sterling, CNCF Ambassador',
    provider: 'CNCF',
    badgeClass: 'sale',
    badgeText: '20% OFF',
    rating: 4.9,
    reviewsCount: 12100,
    price: 27.99,
    originalPrice: 35.00,
    format: 'PDF + Terminal Commands',
    pages: 450,
    publisher: 'KubeNative Books',
    releaseYear: 2026,
    icon: 'fa-solid fa-dharmachakra',
    iconColor: 'var(--provider-cncf)',
    bgGradient: 'linear-gradient(145deg, #091328, #172a54)',
    borderColor: 'var(--provider-cncf)',
    synopsis: 'Pass the practical CKA performance exam. Contains 100+ kubectl imperative shortcuts, etcd backup/restore procedures, kubeadm cluster upgrade steps, NetworkPolicy syntax, and RBAC role binding templates.',
    cheatSheet: '🔑 CKA Command Cheat Sheet:\n• Backup etcd: ETCDCTL_API=3 etcdctl snapshot save /tmp/etcd-backup.db\n• Create deployment fast: kubectl create deploy nginx --image=nginx --replicas=3 --dry-run=client -o yaml\n• Check node status: kubectl top nodes && kubectl get nodes -o wide',
    sampleQuestions: [
      { q: 'Which command generates a deployment YAML manifest without creating it in the cluster?', a: 'kubectl create deploy my-app --image=nginx --dry-run=client -o yaml' }
    ],
    sampleAudioTime: 160,
    reviews: [
      { user: 'Gareth M., DevOps Specialist', rating: 5, date: 'Yesterday', text: 'Passed CKA with 94%! The etcd backup and kubectl imperative command tricks were golden.' }
    ]
  },
  {
    id: 'aws-dop',
    title: 'AWS Certified DevOps Engineer Pro',
    subTitle: 'DOP-C02 Automation Mastery',
    examCode: 'DOP-C02',
    author: 'David Cloud, AWS Golden Jacket',
    provider: 'AWS',
    badgeClass: 'pro',
    badgeText: 'Pro Cert',
    rating: 4.9,
    reviewsCount: 8900,
    price: 34.99,
    originalPrice: 45.00,
    format: 'PDF + EPUB + Terraform Scripts',
    pages: 610,
    publisher: 'CloudCertia Press',
    releaseYear: 2026,
    icon: 'fa-brands fa-aws',
    iconColor: 'var(--provider-aws)',
    bgGradient: 'linear-gradient(145deg, #191207, #332005)',
    borderColor: 'var(--provider-aws)',
    synopsis: 'Advanced guide for DOP-C02. Multi-region CI/CD pipelines with CodePipeline, automated compliance with AWS Config rules, CloudWatch Synthetics, and blue/green ECS/EKS deployments.',
    cheatSheet: '🔑 DOP-C02 Key Takeaways:\n• AWS CodeDeploy Canary deployment shifts 10% traffic first, waits 10 mins, then shifts remaining 90%.\n• AWS Organizations SCPs override all member account IAM policies.',
    sampleQuestions: [
      { q: 'How can you enforce that no S3 buckets in any child account of an AWS Organization are public?', a: 'Apply a Service Control Policy (SCP) at the Root OU level.' }
    ],
    sampleAudioTime: 220,
    reviews: [
      { user: 'Sonia K., Lead DevOps', rating: 5, date: '4 days ago', text: 'Passed DOP-C02! The blue/green deployment strategy diagrams were spot-on.' }
    ]
  },
  {
    id: 'hashi-terraform',
    title: 'HashiCorp Certified: Terraform Associate',
    subTitle: 'Terraform 003 IaC Pass Guide',
    examCode: 'TA-003',
    author: 'Marcus Sterling, HashiCorp Certified',
    provider: 'HashiCorp',
    badgeClass: 'bestseller',
    badgeText: 'Bestseller',
    rating: 4.8,
    reviewsCount: 11400,
    price: 24.99,
    originalPrice: 32.00,
    format: 'PDF + EPUB + HCL Code',
    pages: 360,
    publisher: 'Infrastructure Press',
    releaseYear: 2026,
    icon: 'fa-solid fa-cubes',
    iconColor: 'var(--provider-hashi)',
    bgGradient: 'linear-gradient(145deg, #1b0d2a, #351555)',
    borderColor: 'var(--provider-hashi)',
    synopsis: 'Pass the Terraform Associate (003) exam. Master HCL syntax, terraform state manipulation, remote backends (S3/DynamoDB), Sentinel policy-as-code, and module refactoring.',
    cheatSheet: '🔑 TA-003 Key Exam Takeaways:\n• terraform state mv is used to rename resources without destroying/recreating them.\n• terraform taint marks a resource for recreation on the next apply.\n• Remote backends store terraform.tfstate centrally and lock state with DynamoDB.',
    sampleQuestions: [
      { q: 'Which command forces a specific resource to be destroyed and recreated during the next terraform apply?', a: 'terraform apply -replace="RESOURCE_ADDR" or terraform taint' }
    ],
    sampleAudioTime: 150,
    reviews: [
      { user: 'Jason P., SRE', rating: 5, date: '6 days ago', text: 'Passed with 96%! Concise, clear, and full of real HCL code snippets.' }
    ]
  }
];

class CloudCertiaApp {
  constructor() {
    this.books = [...CLOUD_BOOKS_DATA];
    this.cart = JSON.parse(localStorage.getItem('cloudcertia_cart')) || [];
    this.wishlist = JSON.parse(localStorage.getItem('cloudcertia_wishlist')) || [];
    this.appliedPromo = null;
    
    // Filters
    this.selectedGenre = 'all';
    this.searchQuery = '';
    this.maxPrice = 50;
    this.minRating = 0;
    this.sortBy = 'popular';
    this.viewMode = 'grid';

    // Audio Player State
    this.currentPlayingBook = null;
    this.isPlaying = false;
    this.audioTime = 0;
    this.audioTimer = null;
    this.audioCtx = null;

    // Quiz State
    this.quizStep = 1;
    this.quizAnswers = {};

    this.init();
  }

  init() {
    this.bindEvents();
    this.renderCatalog();
    this.updateCartUI();
    this.updateWishlistUI();
    this.initTheme();
  }

  // Theme Toggle
  initTheme() {
    const savedTheme = localStorage.getItem('cloudcertia_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    this.updateThemeIcon(savedTheme);
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('cloudcertia_theme', next);
    this.updateThemeIcon(next);
    this.showToast(`Switched to ${next} theme mode`, 'fa-circle-half-stroke');
  }

  updateThemeIcon(theme) {
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.innerHTML = theme === 'dark' 
        ? '<i class="fa-solid fa-sun" style="color:#fde047;"></i>' 
        : '<i class="fa-solid fa-moon"></i>';
    }
  }

  // Event Listeners
  bindEvents() {
    const headerSearch = document.getElementById('headerSearchInput');
    if (headerSearch) {
      headerSearch.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.renderCatalog();
      });
    }

    document.getElementById('themeToggleBtn')?.addEventListener('click', () => this.toggleTheme());

    document.getElementById('cartBtn')?.addEventListener('click', () => this.toggleDrawer('cartDrawer', true));
    document.getElementById('closeCartBtn')?.addEventListener('click', () => this.toggleDrawer('cartDrawer', false));
    document.getElementById('cartBackdrop')?.addEventListener('click', () => this.toggleDrawer('cartDrawer', false));

    document.getElementById('wishlistBtn')?.addEventListener('click', () => this.toggleDrawer('wishlistDrawer', true));
    document.getElementById('closeWishlistBtn')?.addEventListener('click', () => this.toggleDrawer('wishlistDrawer', false));
    document.getElementById('wishlistBackdrop')?.addEventListener('click', () => this.toggleDrawer('wishlistDrawer', false));

    document.getElementById('categoryPills')?.addEventListener('click', (e) => {
      const target = e.target.closest('.pill');
      if (target) {
        document.querySelectorAll('#categoryPills .pill').forEach(p => p.classList.remove('active'));
        target.classList.add('active');
        this.selectedGenre = target.getAttribute('data-genre');
        this.renderCatalog();
      }
    });

    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
      priceRange.addEventListener('input', (e) => {
        this.maxPrice = parseFloat(e.target.value);
        document.getElementById('priceValue').innerText = this.maxPrice;
        this.renderCatalog();
      });
    }

    document.getElementById('ratingFilter')?.addEventListener('change', (e) => {
      this.minRating = parseFloat(e.target.value);
      this.renderCatalog();
    });

    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
      this.sortBy = e.target.value;
      this.renderCatalog();
    });

    document.getElementById('gridViewBtn')?.addEventListener('click', () => this.setViewMode('grid'));
    document.getElementById('listViewBtn')?.addEventListener('click', () => this.setViewMode('list'));

    document.getElementById('closeQuickViewBtn')?.addEventListener('click', () => this.closeModal('quickViewBackdrop'));
    document.getElementById('closeQuizBtn')?.addEventListener('click', () => this.closeModal('quizBackdrop'));
    document.getElementById('closeCheckoutBtn')?.addEventListener('click', () => this.closeModal('checkoutBackdrop'));

    document.getElementById('openQuizBtn')?.addEventListener('click', () => this.openQuiz());
    document.getElementById('openQuizNav')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.openQuiz();
    });

    document.getElementById('checkoutBtn')?.addEventListener('click', () => this.openCheckout());
  }

  setViewMode(mode) {
    this.viewMode = mode;
    const grid = document.getElementById('bookGrid');
    document.getElementById('gridViewBtn').classList.toggle('active', mode === 'grid');
    document.getElementById('listViewBtn').classList.toggle('active', mode === 'list');
    
    if (mode === 'list') {
      grid.classList.add('list-view');
    } else {
      grid.classList.remove('list-view');
    }
  }

  // Filtering Logic
  getFilteredBooks() {
    return this.books.filter(book => {
      const matchesGenre = this.selectedGenre === 'all' || book.provider === this.selectedGenre;
      const matchesSearch = book.title.toLowerCase().includes(this.searchQuery) ||
                            book.examCode.toLowerCase().includes(this.searchQuery) ||
                            book.provider.toLowerCase().includes(this.searchQuery) ||
                            book.synopsis.toLowerCase().includes(this.searchQuery);
      const matchesPrice = book.price <= this.maxPrice;
      const matchesRating = book.rating >= this.minRating;
      return matchesGenre && matchesSearch && matchesPrice && matchesRating;
    }).sort((a, b) => {
      if (this.sortBy === 'price-asc') return a.price - b.price;
      if (this.sortBy === 'price-desc') return b.price - a.price;
      if (this.sortBy === 'rating') return b.rating - a.rating;
      if (this.sortBy === 'newest') return b.releaseYear - a.releaseYear;
      return b.reviewsCount - a.reviewsCount;
    });
  }

  // Render High-Tech Certification Book Card
  renderCatalog() {
    const grid = document.getElementById('bookGrid');
    const filtered = this.getFilteredBooks();
    document.getElementById('resultsCount').innerText = filtered.length;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;" class="glass-panel">
          <i class="fa-solid fa-cloud-slash" style="font-size: 3rem; color: var(--text-dim); margin-bottom: 1rem;"></i>
          <h3>No certification eBooks match your criteria</h3>
          <p style="color: var(--text-muted); margin-top: 0.5rem;">Try searching for "AWS", "AZ-305", "CKA", or clearing price filters.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(book => {
      const isWishlisted = this.wishlist.some(id => id === book.id);
      return `
        <article class="book-card glass-panel">
          <div class="card-image-wrap">
            <span class="card-badge badge-${book.badgeClass}">${book.badgeText}</span>
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="app.toggleWishlist('${book.id}')" title="Save eBook">
              <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-bookmark"></i>
            </button>
            
            <!-- Dynamic Tech SVG Cover -->
            <div style="width:100%; height:100%; background:${book.bgGradient}; border-bottom:3px solid ${book.borderColor}; display:flex; flex-direction:column; justify-content:space-between; padding:1.5rem; box-sizing:border-box;">
              <span class="provider-badge provider-${book.provider.toLowerCase()}">${book.provider} Official</span>
              <div style="text-align:center;">
                <i class="${book.icon}" style="font-size:3rem; color:${book.iconColor}; margin-bottom:0.6rem;"></i>
                <h4 style="font-family:var(--font-display); font-size:1.15rem; font-weight:800; color:#fff; line-height:1.2;">${book.title}</h4>
                <div class="code-font" style="font-size:0.85rem; color:${book.iconColor}; margin-top:0.3rem; font-weight:700;">EXAM ${book.examCode}</div>
              </div>
              <div style="font-size:0.72rem; color:var(--text-muted); text-align:center; border-top:1px solid var(--bg-glass-border); padding-top:0.5rem;">
                ${book.pages} Pages &bull; Practice Engine
              </div>
            </div>

            <div class="card-quick-actions">
              <button class="btn btn-primary" onclick="app.addToCart('${book.id}')"><i class="fa-solid fa-download"></i> Get eBook</button>
              <button class="btn btn-secondary" onclick="app.openQuickView('${book.id}')"><i class="fa-solid fa-eye"></i> Quick</button>
              <button class="btn btn-accent" onclick="app.playAudioSample('${book.id}')" title="Audio Flashcards"><i class="fa-solid fa-headphones"></i></button>
            </div>
          </div>
          
          <div class="card-body">
            <div class="card-genre"><i class="${book.icon}"></i> ${book.provider} Certification</div>
            <h3 class="card-title">${book.title}</h3>
            <div class="card-author">by ${book.author}</div>

            <div class="card-rating">
              <i class="fa-solid fa-star"></i>
              <strong>${book.rating}</strong>
              <span>(${book.reviewsCount.toLocaleString()} Passes)</span>
            </div>

            <div class="card-footer">
              <div class="price-wrap">
                <span class="price-current">$${book.price.toFixed(2)}</span>
                ${book.originalPrice ? `<span class="price-original">$${book.originalPrice.toFixed(2)}</span>` : ''}
              </div>
              <span style="font-size:0.75rem; color:var(--text-dim); border:1px solid var(--bg-glass-border); padding:2px 8px; border-radius:4px;" class="code-font">${book.examCode}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Cart Management
  addToCart(bookId, format = null) {
    const book = this.books.find(b => b.id === bookId);
    if (!book) return;

    const chosenFormat = format || book.format;
    const existing = this.cart.find(item => item.id === bookId && item.format === chosenFormat);

    if (existing) {
      existing.qty += 1;
    } else {
      this.cart.push({
        id: book.id,
        title: book.title,
        price: book.price,
        examCode: book.examCode,
        format: chosenFormat,
        qty: 1
      });
    }

    this.saveCart();
    this.updateCartUI();
    this.showToast(`Added "${book.title}" eBook to Cart! 🛒`, 'fa-bag-shopping');
  }

  updateCartQty(id, format, change) {
    const item = this.cart.find(i => i.id === id && i.format === format);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
      this.cart = this.cart.filter(i => !(i.id === id && i.format === format));
    }
    this.saveCart();
    this.updateCartUI();
  }

  removeFromCart(id, format) {
    this.cart = this.cart.filter(i => !(i.id === id && i.format === format));
    this.saveCart();
    this.updateCartUI();
  }

  saveCart() {
    localStorage.setItem('cloudcertia_cart', JSON.stringify(this.cart));
  }

  updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const totalCount = this.cart.reduce((sum, item) => sum + item.qty, 0);
    if (badge) badge.innerText = totalCount;

    const list = document.getElementById('cartItemsList');
    if (!list) return;

    if (this.cart.length === 0) {
      list.innerHTML = `
        <div style="text-align:center; padding: 3rem 1rem; color:var(--text-muted);">
          <i class="fa-solid fa-cloud-arrow-down" style="font-size:3rem; margin-bottom:1rem; opacity:0.3;"></i>
          <p>Your certification cart is empty.</p>
        </div>
      `;
    } else {
      list.innerHTML = this.cart.map(item => `
        <div class="cart-item">
          <div style="width:48px; height:64px; background:var(--bg-card); border-radius:6px; display:flex; align-items:center; justify-content:center; color:var(--accent-primary); font-size:1.2rem; font-weight:800;" class="code-font">
            ${item.examCode.slice(0,3)}
          </div>
          <div class="cart-item-info">
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-format">${item.format} &bull; $${item.price.toFixed(2)}</div>
            <div class="cart-item-row">
              <div class="qty-control">
                <button class="qty-btn" onclick="app.updateCartQty('${item.id}', '${item.format}', -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="app.updateCartQty('${item.id}', '${item.format}', 1)">+</button>
              </div>
              <button style="background:none; border:none; color:#ef4444; cursor:pointer; font-size:0.85rem;" onclick="app.removeFromCart('${item.id}', '${item.format}')">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }

    const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discount = 0;
    if (this.appliedPromo === 'PASS20') discount = subtotal * 0.20;
    if (this.appliedPromo === 'CLOUD15') discount = subtotal * 0.15;

    const total = Math.max(0, subtotal - discount);

    const progressFill = document.getElementById('shippingProgress');
    const shippingText = document.getElementById('shippingText');
    if (progressFill && shippingText) {
      const goal = 50.00;
      const percent = Math.min(100, (subtotal / goal) * 100);
      progressFill.style.width = `${percent}%`;
      if (subtotal >= goal) {
        shippingText.innerHTML = '🎉 You unlocked <strong>FREE Practice Exam Engine Simulator Access</strong>!';
      } else {
        const remaining = goal - subtotal;
        shippingText.innerHTML = `Add <strong>$${remaining.toFixed(2)}</strong> more for <strong>FREE Exam Simulator Access</strong>!`;
      }
    }

    document.getElementById('cartSubtotal').innerText = `$${subtotal.toFixed(2)}`;
    document.getElementById('cartDiscount').innerText = `-$${discount.toFixed(2)}`;
    document.getElementById('cartTotal').innerText = `$${total.toFixed(2)}`;
  }

  applyPromo() {
    const input = document.getElementById('promoInput');
    const code = input ? input.value.trim().toUpperCase() : '';

    if (code === 'PASS20' || code === 'CLOUD15') {
      this.appliedPromo = code;
      this.updateCartUI();
      this.showToast(`Promo Code ${code} applied! Saved 20% 🎉`, 'fa-tag');
    } else {
      this.showToast('Invalid promo. Try "PASS20"', 'fa-circle-exclamation');
    }
  }

  // Wishlist
  toggleWishlist(bookId) {
    const index = this.wishlist.indexOf(bookId);
    if (index > -1) {
      this.wishlist.splice(index, 1);
      this.showToast('Removed from Saved Guides', 'fa-bookmark');
    } else {
      this.wishlist.push(bookId);
      this.showToast('Saved Certification eBook! 🔖', 'fa-bookmark');
    }
    localStorage.setItem('cloudcertia_wishlist', JSON.stringify(this.wishlist));
    this.updateWishlistUI();
    this.renderCatalog();
  }

  updateWishlistUI() {
    const badge = document.getElementById('wishlistBadge');
    if (badge) badge.innerText = this.wishlist.length;

    const list = document.getElementById('wishlistItemsList');
    if (!list) return;

    if (this.wishlist.length === 0) {
      list.innerHTML = `
        <div style="text-align:center; padding: 3rem 1rem; color:var(--text-muted);">
          <i class="fa-solid fa-bookmark" style="font-size:3rem; margin-bottom:1rem; opacity:0.3;"></i>
          <p>No saved certification guides.</p>
        </div>
      `;
    } else {
      const items = this.books.filter(b => this.wishlist.includes(b.id));
      list.innerHTML = items.map(book => `
        <div class="cart-item">
          <div style="width:48px; height:64px; background:var(--bg-card); border-radius:6px; display:flex; align-items:center; justify-content:center; color:${book.iconColor}; font-size:1.2rem;" class="code-font">
            ${book.examCode.slice(0,3)}
          </div>
          <div class="cart-item-info">
            <div class="cart-item-title">${book.title}</div>
            <div class="cart-item-format">by ${book.author} &bull; $${book.price.toFixed(2)}</div>
            <div style="margin-top:auto; display:flex; gap:0.5rem;">
              <button class="btn btn-primary" style="padding:0.4rem 0.8rem; font-size:0.8rem;" onclick="app.addToCart('${book.id}')">Get eBook</button>
              <button class="btn btn-secondary" style="padding:0.4rem 0.6rem; font-size:0.8rem;" onclick="app.toggleWishlist('${book.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  // Quick View Modal
  openQuickView(bookId) {
    const book = this.books.find(b => b.id === bookId);
    if (!book) return;

    const content = document.getElementById('quickViewContent');
    content.innerHTML = `
      <div class="detail-cover-col">
        <div style="width:100%; aspect-ratio:2/3; background:${book.bgGradient}; border-radius:12px; border:2px solid ${book.borderColor}; display:flex; flex-direction:column; justify-content:space-between; padding:2rem; box-shadow:0 15px 35px rgba(0,0,0,0.5);">
          <span class="provider-badge provider-${book.provider.toLowerCase()}">${book.provider} Official</span>
          <div style="text-align:center;">
            <i class="${book.icon}" style="font-size:4rem; color:${book.iconColor}; margin-bottom:1rem;"></i>
            <h3 style="font-family:var(--font-display); font-size:1.4rem; font-weight:800; color:#fff; line-height:1.2;">${book.title}</h3>
            <div class="code-font" style="font-size:1rem; color:${book.iconColor}; margin-top:0.5rem; font-weight:700;">EXAM ${book.examCode}</div>
          </div>
          <div style="font-size:0.8rem; color:var(--text-muted); text-align:center; border-top:1px solid var(--bg-glass-border); padding-top:0.8rem;">
            ${book.pages} Pages &bull; Instant Digital Delivery
          </div>
        </div>
        
        <div class="format-picker">
          <div style="font-size:0.85rem; font-weight:700; color:var(--text-muted);">SELECT EBOOK PACKAGE:</div>
          <div class="format-option active" onclick="app.selectFormat(this, ${book.price})">
            <div>
              <div style="font-weight:700;">Full eBook Bundle (PDF + EPUB)</div>
              <div style="font-size:0.75rem; color:var(--text-muted);">Includes Exam Practice Questions</div>
            </div>
            <strong>$${book.price.toFixed(2)}</strong>
          </div>
          <div class="format-option" onclick="app.selectFormat(this, 14.99)">
            <div>
              <div style="font-weight:700;">Kindle / eReader Edition</div>
              <div style="font-size:0.75rem; color:var(--text-muted);">Instant Send-to-Kindle</div>
            </div>
            <strong>$14.99</strong>
          </div>
          <div class="format-option" onclick="app.selectFormat(this, 19.99)">
            <div>
              <div style="font-weight:700;">Audio Exam Flashcards 🎧</div>
              <div style="font-size:0.75rem; color:var(--text-muted);">MP3 Audio Notes & Summaries</div>
            </div>
            <strong>$19.99</strong>
          </div>
        </div>
      </div>

      <div>
        <div class="hero-tag"><i class="fa-solid fa-certificate"></i> ${book.provider} Exam Code: <code class="code-font">${book.examCode}</code></div>
        <h2 style="font-family:var(--font-display); font-size:2.2rem; font-weight:800; margin-bottom:0.5rem;">${book.title}</h2>
        <div style="color:var(--text-muted); font-size:1.05rem; margin-bottom:1rem;">Authored by <strong class="gradient-text">${book.author}</strong></div>

        <div class="hero-rating" style="margin-bottom:1.5rem;">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <span><strong>${book.rating}</strong> (${book.reviewsCount.toLocaleString()} Verified Exam Passes)</span>
        </div>

        <div class="detail-tabs">
          <button class="tab-btn active" onclick="app.switchTab('overview')">Overview</button>
          <button class="tab-btn" onclick="app.switchTab('cheatsheet')">Exam Cheat Sheet</button>
          <button class="tab-btn" onclick="app.switchTab('questions')">Sample Questions (${book.sampleQuestions.length})</button>
        </div>

        <div class="tab-content active" id="tab-overview">
          <p style="color:var(--text-muted); line-height:1.7; font-size:1rem; margin-bottom:1.5rem;">${book.synopsis}</p>
          <div class="hero-meta-grid">
            <div class="meta-item"><span class="meta-label">Publisher</span><span class="meta-value">${book.publisher}</span></div>
            <div class="meta-item"><span class="meta-label">Pages</span><span class="meta-value">${book.pages}</span></div>
            <div class="meta-item"><span class="meta-label">Release Year</span><span class="meta-value">${book.releaseYear}</span></div>
          </div>
        </div>

        <div class="tab-content" id="tab-cheatsheet">
          <div style="background:rgba(10,15,28,0.9); border:1px solid var(--accent-primary); padding:1.5rem; border-radius:var(--radius-md); font-family:var(--font-code); line-height:1.8; color:#7dd3fc; max-height:220px; overflow-y:auto; white-space:pre-line; font-size:0.88rem;">
            ${book.cheatSheet}
          </div>
        </div>

        <div class="tab-content" id="tab-questions">
          <div style="display:flex; flex-direction:column; gap:1rem; max-height:220px; overflow-y:auto;">
            ${book.sampleQuestions.map((sq, i) => `
              <div style="background:rgba(255,255,255,0.03); padding:1rem; border-radius:var(--radius-sm); border:1px solid var(--bg-glass-border);">
                <div style="font-weight:700; color:var(--text-main); margin-bottom:0.4rem;">Q${i+1}: ${sq.q}</div>
                <div style="font-size:0.88rem; color:var(--accent-emerald); font-weight:600;"><i class="fa-solid fa-circle-check"></i> Answer: ${sq.a}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="margin-top:2rem; display:flex; gap:1rem;">
          <button class="btn btn-primary" style="flex:1;" onclick="app.addToCart('${book.id}')">
            <i class="fa-solid fa-download"></i> Get eBook Bundle ($${book.price.toFixed(2)})
          </button>
          <button class="btn btn-accent" onclick="app.playAudioSample('${book.id}')">
            <i class="fa-solid fa-headphones"></i> Audio Notes 🎧
          </button>
        </div>
      </div>
    `;

    this.openModal('quickViewBackdrop');
  }

  selectFormat(element, price) {
    document.querySelectorAll('.format-option').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
  }

  switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById(`tab-${tabName}`).classList.add('active');
  }

  // Audio Player
  playAudioSample(bookId) {
    const book = this.books.find(b => b.id === bookId);
    if (!book) return;

    this.currentPlayingBook = book;
    this.isPlaying = true;
    this.audioTime = 0;

    const bar = document.getElementById('audioPlayerBar');
    document.getElementById('audioTitle').innerText = `${book.examCode} Exam Audio Notes`;
    document.getElementById('audioAuthor').innerText = `${book.title} • Key Architectural Patterns`;
    
    bar.classList.add('active');
    this.startAudioSynth();

    if (this.audioTimer) clearInterval(this.audioTimer);
    this.audioTimer = setInterval(() => {
      if (this.isPlaying) {
        this.audioTime += 1;
        document.getElementById('audioCurrentTime').innerText = this.formatTime(this.audioTime);
        document.getElementById('audioScrubber').value = this.audioTime;
        if (this.audioTime >= book.sampleAudioTime) {
          this.toggleAudioPlay();
        }
      }
    }, 1000);

    this.showToast(`Playing audio flashcards for ${book.examCode} 🎧`, 'fa-headphones');
  }

  startAudioSynth() {
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.015, this.audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.25);
    } catch(e) {}
  }

  toggleAudioPlay() {
    this.isPlaying = !this.isPlaying;
    const btn = document.getElementById('audioPlayToggleBtn');
    btn.innerHTML = this.isPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
  }

  skipAudio(seconds) {
    this.audioTime = Math.max(0, this.audioTime + seconds);
    document.getElementById('audioScrubber').value = this.audioTime;
    document.getElementById('audioCurrentTime').innerText = this.formatTime(this.audioTime);
  }

  closeAudioPlayer() {
    this.isPlaying = false;
    if (this.audioTimer) clearInterval(this.audioTimer);
    document.getElementById('audioPlayerBar').classList.remove('active');
  }

  formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  // Cert Path Finder Quiz
  openQuiz() {
    this.quizStep = 1;
    this.quizAnswers = {};
    this.renderQuizStep();
    this.openModal('quizBackdrop');
  }

  renderQuizStep() {
    const wizard = document.getElementById('quizWizard');
    if (this.quizStep === 1) {
      wizard.innerHTML = `
        <div class="hero-tag"><i class="fa-solid fa-compass"></i> Step 1 of 3: Cloud Target</div>
        <h2 style="font-family:var(--font-display); font-size:1.8rem; margin-bottom:1rem;">Which cloud ecosystem are you preparing for?</h2>
        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-top:1.5rem;">
          <button class="btn btn-secondary" style="padding:1.2rem; text-align:left; justify-content:flex-start;" onclick="app.answerQuiz('provider', 'AWS')">
            <i class="fa-brands fa-aws" style="font-size:1.8rem; color:var(--provider-aws);"></i>
            <div>
              <div style="font-weight:700;">Amazon Web Services</div>
              <div style="font-size:0.8rem; color:var(--text-muted);">SAA-C03 & DOP-C02</div>
            </div>
          </button>
          
          <button class="btn btn-secondary" style="padding:1.2rem; text-align:left; justify-content:flex-start;" onclick="app.answerQuiz('provider', 'Azure')">
            <i class="fa-brands fa-microsoft" style="font-size:1.8rem; color:var(--provider-azure);"></i>
            <div>
              <div style="font-weight:700;">Microsoft Azure</div>
              <div style="font-size:0.8rem; color:var(--text-muted);">AZ-305 Architecture</div>
            </div>
          </button>

          <button class="btn btn-secondary" style="padding:1.2rem; text-align:left; justify-content:flex-start;" onclick="app.answerQuiz('provider', 'CNCF')">
            <i class="fa-solid fa-dharmachakra" style="font-size:1.8rem; color:var(--provider-cncf);"></i>
            <div>
              <div style="font-weight:700;">Kubernetes / CNCF</div>
              <div style="font-size:0.8rem; color:var(--text-muted);">CKA Hands-On Exam</div>
            </div>
          </button>

          <button class="btn btn-secondary" style="padding:1.2rem; text-align:left; justify-content:flex-start;" onclick="app.answerQuiz('provider', 'GCP')">
            <i class="fa-brands fa-google" style="font-size:1.8rem; color:var(--provider-gcp);"></i>
            <div>
              <div style="font-weight:700;">Google Cloud</div>
              <div style="font-size:0.8rem; color:var(--text-muted);">GCP Architect</div>
            </div>
          </button>
        </div>
      `;
    } else if (this.quizStep === 2) {
      wizard.innerHTML = `
        <div class="hero-tag"><i class="fa-solid fa-compass"></i> Step 2 of 3: Role Level</div>
        <h2 style="font-family:var(--font-display); font-size:1.8rem; margin-bottom:1rem;">What is your target certification tier?</h2>
        
        <div style="display:flex; flex-direction:column; gap:1rem; margin-top:1.5rem;">
          <button class="btn btn-secondary" style="padding:1rem 1.5rem; justify-content:flex-start;" onclick="app.answerQuiz('level', 'assoc')">
            <i class="fa-solid fa-layer-group gradient-text"></i> Associate / Administrator Level (1-2 yrs experience)
          </button>
          <button class="btn btn-secondary" style="padding:1rem 1.5rem; justify-content:flex-start;" onclick="app.answerQuiz('level', 'pro')">
            <i class="fa-solid fa-crown gold-text"></i> Professional / Architect Expert Level (3+ yrs experience)
          </button>
        </div>
      `;
    } else if (this.quizStep === 3) {
      const matched = this.books.filter(b => b.provider === this.quizAnswers.provider);
      const topMatch = matched[0] || this.books[0];

      wizard.innerHTML = `
        <div class="hero-tag"><i class="fa-solid fa-circle-check" style="color:var(--accent-emerald);"></i> Recommended Pass Guide</div>
        <h2 style="font-family:var(--font-display); font-size:1.8rem; margin-bottom:1.5rem;">Recommended eBook: <span class="gradient-text">${topMatch.title}</span></h2>
        
        <div style="display:flex; gap:1.5rem; background:rgba(255,255,255,0.03); padding:1.5rem; border-radius:var(--radius-md); border:1px solid var(--bg-glass-border); margin-bottom:1.5rem;">
          <div style="width:100px; height:130px; background:${topMatch.bgGradient}; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:center; color:${topMatch.iconColor}; border:1px solid ${topMatch.borderColor};" class="code-font">
            <i class="${topMatch.icon}" style="font-size:2rem; margin-bottom:0.4rem;"></i>
            <strong>${topMatch.examCode}</strong>
          </div>
          <div>
            <h3 style="font-size:1.2rem; font-weight:700;">${topMatch.title}</h3>
            <div style="color:var(--text-muted); font-size:0.9rem; margin-bottom:0.5rem;">by ${topMatch.author}</div>
            <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.5;">${topMatch.synopsis}</p>
          </div>
        </div>

        <div style="display:flex; gap:1rem;">
          <button class="btn btn-primary" style="flex:1;" onclick="app.addToCart('${topMatch.id}'); app.closeModal('quizBackdrop');">
            Add Certification eBook to Cart ($${topMatch.price.toFixed(2)})
          </button>
          <button class="btn btn-secondary" onclick="app.openQuickView('${topMatch.id}'); app.closeModal('quizBackdrop');">
            View Details
          </button>
        </div>
      `;
    }
  }

  answerQuiz(key, value) {
    this.quizAnswers[key] = value;
    this.quizStep += 1;
    this.renderQuizStep();
  }

  // Checkout Flow
  openCheckout() {
    if (this.cart.length === 0) {
      this.showToast('Your cart is empty!', 'fa-circle-exclamation');
      return;
    }
    this.toggleDrawer('cartDrawer', false);
    this.renderCheckoutStep(1);
    this.openModal('checkoutBackdrop');
  }

  renderCheckoutStep(step) {
    const container = document.getElementById('checkoutContent');
    const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const total = subtotal;

    if (step === 1) {
      container.innerHTML = `
        <div class="hero-tag"><i class="fa-solid fa-cloud-arrow-down"></i> Step 1 of 2: Digital Delivery Account</div>
        <h2 style="font-family:var(--font-display); font-size:1.8rem; margin-bottom:1.5rem;">eBook Delivery Information</h2>
        
        <form onsubmit="event.preventDefault(); app.renderCheckoutStep(2);" style="display:grid; grid-template-columns:1fr 1fr; gap:1.2rem;">
          <div style="grid-column:1 / -1;">
            <label style="font-size:0.85rem; color:var(--text-muted);">Email Address (Where your PDF/EPUB download link will be sent)</label>
            <input type="email" required placeholder="cloud.engineer@example.com" class="select-input" style="width:100%; margin-top:0.4rem;">
          </div>
          <div>
            <label style="font-size:0.85rem; color:var(--text-muted);">First Name</label>
            <input type="text" required placeholder="Alex" class="select-input" style="width:100%; margin-top:0.4rem;">
          </div>
          <div>
            <label style="font-size:0.85rem; color:var(--text-muted);">Last Name</label>
            <input type="text" required placeholder="Morgan" class="select-input" style="width:100%; margin-top:0.4rem;">
          </div>

          <div style="grid-column:1 / -1; margin-top:1rem; display:flex; justify-content:space-between; align-items:center;">
            <div>Total to Pay: <strong class="gradient-text" style="font-size:1.3rem;">$${total.toFixed(2)}</strong></div>
            <button type="submit" class="btn btn-primary">Proceed to Payment <i class="fa-solid fa-arrow-right"></i></button>
          </div>
        </form>
      `;
    } else if (step === 2) {
      container.innerHTML = `
        <div class="hero-tag"><i class="fa-solid fa-lock"></i> Step 2 of 2: Instant Payment</div>
        <h2 style="font-family:var(--font-display); font-size:1.8rem; margin-bottom:1.5rem;">Select Payment Option</h2>

        <div style="display:flex; gap:1rem; margin-bottom:1.5rem;">
          <button class="btn btn-secondary active" style="flex:1;"><i class="fa-solid fa-credit-card"></i> Credit Card</button>
          <button class="btn btn-secondary" style="flex:1;"><i class="fa-brands fa-apple"></i> Apple Pay</button>
          <button class="btn btn-secondary" style="flex:1;"><i class="fa-brands fa-paypal"></i> PayPal</button>
        </div>

        <form onsubmit="event.preventDefault(); app.completeOrder();" style="display:flex; flex-direction:column; gap:1rem;">
          <div>
            <label style="font-size:0.85rem; color:var(--text-muted);">Card Number</label>
            <input type="text" required placeholder="4532 •••• •••• 8892" class="select-input" style="width:100%; margin-top:0.4rem;">
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div>
              <label style="font-size:0.85rem; color:var(--text-muted);">Expiry Date</label>
              <input type="text" required placeholder="08 / 28" class="select-input" style="width:100%; margin-top:0.4rem;">
            </div>
            <div>
              <label style="font-size:0.85rem; color:var(--text-muted);">CVC</label>
              <input type="text" required placeholder="382" class="select-input" style="width:100%; margin-top:0.4rem;">
            </div>
          </div>

          <button type="submit" class="btn btn-primary" style="margin-top:1.5rem; padding:1rem;">
            <i class="fa-solid fa-bolt"></i> Pay $${total.toFixed(2)} & Get Instant Access
          </button>
        </form>
      `;
    }
  }

  completeOrder() {
    const orderId = 'CERT-' + Math.floor(100000 + Math.random() * 900000);
    const container = document.getElementById('checkoutContent');

    container.innerHTML = `
      <div style="text-align:center; padding:2rem 1rem;">
        <div style="width:70px; height:70px; border-radius:50%; background:linear-gradient(135deg, var(--accent-emerald), #059669); color:#fff; display:inline-flex; align-items:center; justify-content:center; font-size:2rem; margin-bottom:1.5rem; box-shadow:0 10px 25px rgba(16,185,129,0.4);">
          <i class="fa-solid fa-circle-check"></i>
        </div>
        <h2 style="font-family:var(--font-display); font-size:2.2rem; font-weight:800; margin-bottom:0.5rem;">eBooks Ready for Download!</h2>
        <p style="color:var(--text-muted); font-size:1.05rem; margin-bottom:1.5rem;">Order reference: <strong class="gradient-text">${orderId}</strong>. Check your email inbox for your download links.</p>

        <div style="background:rgba(255,255,255,0.03); border:1px solid var(--bg-glass-border); padding:1.5rem; border-radius:var(--radius-md); text-align:left; max-width:480px; margin:0 auto 2rem;">
          <div style="display:flex; justify-content:space-between; margin-bottom:0.8rem;">
            <span style="color:var(--text-muted);">PDF & EPUB Download</span>
            <strong style="color:var(--accent-emerald);"><i class="fa-solid fa-download"></i> Instant Ready</strong>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.8rem;">
            <span style="color:var(--text-muted);">Send to Kindle</span>
            <strong style="color:var(--accent-primary);"><i class="fa-solid fa-paper-plane"></i> Sent</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-muted);">Exam Simulator Access</span>
            <strong style="color:var(--accent-gold);"><i class="fa-solid fa-key"></i> Activated</strong>
          </div>
        </div>

        <button class="btn btn-primary" onclick="app.closeModal('checkoutBackdrop')">
          Return to Cloud Cert Store
        </button>
      </div>
    `;

    this.cart = [];
    this.saveCart();
    this.updateCartUI();
    this.showToast(`Order ${orderId} completed! eBooks unlocked 🎉`, 'fa-circle-check');
  }

  toggleDrawer(id, show) {
    const backdrop = document.getElementById(id.replace('Drawer', 'Backdrop'));
    const drawer = document.getElementById(id);
    if (backdrop && drawer) {
      backdrop.classList.toggle('active', show);
      drawer.classList.toggle('active', show);
    }
  }

  openModal(backdropId) {
    document.getElementById(backdropId)?.classList.add('active');
  }

  closeModal(backdropId) {
    document.getElementById(backdropId)?.classList.remove('active');
  }

  showToast(message, icon = 'fa-info-circle') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid ${icon} gradient-text"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

window.app = new CloudCertiaApp();
