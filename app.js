// Application Data
const appData = {
    aws: {
        description: "Amazon Web Services - Cloud computing platform",
        services: [
            {
                name: "EC2",
                icon: "🖥️",
                description: "Virtual servers in the cloud",
                features: [
                    "Resizable compute capacity",
                    "Multiple instance types (t2.micro for free tier)",
                    "Integration with Auto Scaling and Load Balancing",
                    "Supports various AMIs (Amazon Machine Images)"
                ],
                installation: [
                    "1. Log in to AWS Management Console",
                    "2. Navigate to EC2 Dashboard",
                    "3. Click 'Launch Instance'",
                    "4. Choose AMI (Amazon Linux, Ubuntu, Windows)",
                    "5. Select instance type (t2.micro for free tier)",
                    "6. Configure key pair for SSH access",
                    "7. Set up security groups (SSH port 22, HTTP port 80)",
                    "8. Launch and connect to your instance"
                ],
                use_cases: [
                    "Web hosting",
                    "Application servers",
                    "Development environments"
                ]
            },
            {
                name: "S3",
                icon: "🪣",
                description: "Object storage service with high scalability",
                features: [
                    "Unlimited storage capacity",
                    "99.999999999% (11 9's) durability",
                    "Versioning and lifecycle management",
                    "Access control via IAM policies"
                ],
                installation: [
                    "1. Open S3 console in AWS Management Console",
                    "2. Click 'Create bucket'",
                    "3. Enter unique bucket name",
                    "4. Select AWS region",
                    "5. Configure versioning, logging, and tags",
                    "6. Set bucket permissions (public/private)",
                    "7. Upload objects using console or AWS CLI"
                ],
                use_cases: [
                    "Data backup",
                    "Static website hosting",
                    "Data lakes"
                ]
            },
            {
                name: "Lambda",
                icon: "⚡",
                description: "Serverless compute service",
                features: [
                    "Run code without managing servers",
                    "Event-driven execution",
                    "Pay-per-use pricing model",
                    "Supports Python, Node.js, Java, Go, .NET"
                ],
                installation: [
                    "1. Navigate to AWS Lambda console",
                    "2. Click 'Create Function'",
                    "3. Choose 'Author from scratch'",
                    "4. Enter function name",
                    "5. Select runtime (Python 3.11, Node.js, etc.)",
                    "6. Configure execution role and permissions",
                    "7. Write function code in browser IDE",
                    "8. Test function with sample events",
                    "9. Configure triggers (S3, API Gateway, SNS)"
                ],
                use_cases: [
                    "API backends",
                    "Data processing",
                    "Automation tasks"
                ]
            },
            {
                name: "RDS",
                icon: "🗄️",
                description: "Managed relational database service",
                features: [
                    "Supports PostgreSQL, MySQL, MariaDB, Oracle",
                    "Automated backups and snapshots",
                    "Multi-AZ deployments for high availability",
                    "Read replicas for scalability"
                ],
                installation: [
                    "1. Open RDS console",
                    "2. Click 'Create database'",
                    "3. Select database engine",
                    "4. Choose deployment option (Single-AZ or Multi-AZ)",
                    "5. Configure instance specifications",
                    "6. Set database credentials",
                    "7. Configure VPC and security groups",
                    "8. Enable automated backups",
                    "9. Launch database instance"
                ],
                use_cases: [
                    "Production databases",
                    "SaaS applications",
                    "E-commerce platforms"
                ]
            },
            {
                name: "DynamoDB",
                icon: "📊",
                description: "Serverless NoSQL database",
                features: [
                    "Key-value and document data models",
                    "Single-digit millisecond performance",
                    "Built-in security and backup",
                    "Auto-scaling capabilities"
                ],
                installation: [
                    "1. Navigate to DynamoDB console",
                    "2. Click 'Create table'",
                    "3. Enter table name",
                    "4. Define primary key (partition key and sort key)",
                    "5. Configure read/write capacity mode",
                    "6. Enable encryption and point-in-time recovery",
                    "7. Create table and start adding items"
                ],
                use_cases: [
                    "Gaming leaderboards",
                    "IoT data storage",
                    "Mobile backends"
                ]
            },
            {
                name: "SQS",
                icon: "📬",
                description: "Managed message queuing service",
                features: [
                    "Fully managed message queuing",
                    "Standard and FIFO queues",
                    "Unlimited throughput",
                    "Message retention up to 14 days"
                ],
                installation: [
                    "1. Open SQS console",
                    "2. Click 'Create queue'",
                    "3. Choose queue type (Standard or FIFO)",
                    "4. Configure queue settings",
                    "5. Set up access policies",
                    "6. Create queue and get queue URL",
                    "7. Send and receive messages via SDK"
                ],
                use_cases: [
                    "Microservices decoupling",
                    "Batch processing",
                    "Order processing"
                ]
            },
            {
                name: "SNS",
                icon: "🔔",
                description: "Pub/sub messaging service",
                features: [
                    "Push notifications to multiple subscribers",
                    "Support for SMS, email, HTTP endpoints",
                    "Topic-based message filtering",
                    "Message fanout to multiple services"
                ],
                installation: [
                    "1. Navigate to SNS console",
                    "2. Create topic (Standard or FIFO)",
                    "3. Configure topic settings",
                    "4. Create subscriptions (email, SMS, Lambda)",
                    "5. Publish messages to topic",
                    "6. Monitor delivery status"
                ],
                use_cases: [
                    "Application alerts",
                    "System notifications",
                    "Fan-out architectures"
                ]
            },
            {
                name: "CloudFront",
                icon: "🌐",
                description: "Content Delivery Network (CDN)",
                features: [
                    "Global edge network",
                    "DDoS protection",
                    "SSL/TLS encryption",
                    "Real-time metrics and logging"
                ],
                installation: [
                    "1. Open CloudFront console",
                    "2. Click 'Create distribution'",
                    "3. Choose origin (S3, EC2, Load Balancer)",
                    "4. Configure cache behaviors",
                    "5. Set up SSL certificate",
                    "6. Configure geo-restrictions if needed",
                    "7. Create distribution and get domain name"
                ],
                use_cases: [
                    "Website acceleration",
                    "Video streaming",
                    "API acceleration"
                ]
            }
        ]
    },
    kubernetes: {
        concepts: [
            { name: "Pod", desc: "Smallest deployable unit" },
            { name: "Service", desc: "Expose applications" },
            { name: "Deployment", desc: "Manage pod replicas" },
            { name: "Namespace", desc: "Virtual cluster" },
            { name: "ConfigMap", desc: "Configuration data" },
            { name: "Secret", desc: "Sensitive data" },
            { name: "Volume", desc: "Persistent storage" },
            { name: "Ingress", desc: "HTTP/HTTPS routing" }
        ]
    },
    linux: {
        topics: [
            {
                name: "File System Navigation",
                commands: [
                    "ls - List directory contents",
                    "cd - Change directory",
                    "pwd - Print working directory",
                    "mkdir - Create directory",
                    "rm - Remove files/directories",
                    "cp - Copy files",
                    "mv - Move/rename files",
                    "find - Search for files",
                    "locate - Find files by name",
                    "tree - Display directory tree"
                ]
            },
            {
                name: "User and Permissions",
                commands: [
                    "chmod - Change file permissions",
                    "chown - Change file owner",
                    "sudo - Execute with elevated privileges",
                    "useradd - Add user",
                    "passwd - Change password",
                    "su - Switch user",
                    "groups - Show user groups",
                    "whoami - Show current user"
                ]
            },
            {
                name: "Process Management",
                commands: [
                    "ps - List processes",
                    "top - Monitor system resources",
                    "htop - Enhanced process viewer",
                    "kill - Terminate process",
                    "killall - Terminate processes by name",
                    "systemctl - Manage services",
                    "journalctl - View system logs",
                    "nohup - Run command immune to hangups"
                ]
            },
            {
                name: "Package Management",
                ubuntu: [
                    "apt update - Update package list",
                    "apt install - Install package",
                    "apt remove - Remove package",
                    "apt upgrade - Upgrade packages",
                    "apt search - Search packages",
                    "dpkg -l - List installed packages"
                ],
                rhel: [
                    "yum update - Update packages",
                    "yum install - Install package",
                    "yum remove - Remove package",
                    "yum search - Search packages",
                    "rpm -qa - List installed packages",
                    "dnf - Modern package manager"
                ]
            }
        ]
    }
};

// Global state
let currentPage = 'home';
let searchResults = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupSearch();
    populateAWSServices();
    populateKubernetesConcepts();
    populateLinuxSections();
});

function initializeApp() {
    showPage('home');
    updateBreadcrumb(['Home']);
}

function setupEventListeners() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
    
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.remove('active');
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024) {
            if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchContainer = document.getElementById('searchContainer');
    
    searchInput.addEventListener('input', handleSearch);
    
    // Show/hide search based on current page
    function toggleSearch() {
        if (currentPage === 'home') {
            searchContainer.style.display = 'block';
        } else {
            searchContainer.style.display = 'none';
        }
    }
    
    // Call toggleSearch whenever page changes
    window.addEventListener('pagechange', toggleSearch);
    toggleSearch();
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const techCards = document.querySelectorAll('.tech-card');
    
    if (!query) {
        techCards.forEach(card => card.style.display = 'flex');
        return;
    }
    
    techCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        const services = card.querySelector('.tech-services').textContent.toLowerCase();
        
        const matches = title.includes(query) || description.includes(query) || services.includes(query);
        card.style.display = matches ? 'flex' : 'none';
    });
}

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'none';
    });
    
    // Show selected page
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
        targetPage.style.display = 'block';
        currentPage = pageId;
        
        // Update active navigation
        updateActiveNav(pageId);
        
        // Update breadcrumb
        const breadcrumbMap = {
            'home': ['Home'],
            'aws': ['Home', 'AWS'],
            'terraform': ['Home', 'Terraform'],
            'kubernetes': ['Home', 'Kubernetes'],
            'linux': ['Home', 'Linux'],
            'git': ['Home', 'Git/GitHub'],
            'docker': ['Home', 'Docker/Podman']
        };
        updateBreadcrumb(breadcrumbMap[pageId] || ['Home']);
        
        // Dispatch page change event
        window.dispatchEvent(new Event('pagechange'));
        
        // Close mobile menu
        document.getElementById('sidebar').classList.remove('active');
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

function updateActiveNav(pageId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[onclick="showPage('${pageId}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

function updateBreadcrumb(items) {
    const breadcrumb = document.getElementById('breadcrumb');
    breadcrumb.innerHTML = '';
    
    items.forEach((item, index) => {
        const span = document.createElement('span');
        span.className = 'breadcrumb-item';
        span.textContent = item;
        breadcrumb.appendChild(span);
        
        if (index < items.length - 1) {
            const separator = document.createElement('span');
            separator.className = 'breadcrumb-separator';
            separator.textContent = '/';
            breadcrumb.appendChild(separator);
        }
    });
}

function populateAWSServices() {
    const grid = document.getElementById('awsServicesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    appData.aws.services.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
            <div class="service-card-icon">${service.icon}</div>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
        `;
        
        serviceCard.addEventListener('click', () => showServiceModal(service));
        grid.appendChild(serviceCard);
    });
}

function showServiceModal(service) {
    const modal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.innerHTML = `${service.icon} ${service.name}`;
    
    modalBody.innerHTML = `
        <div class="modal-section">
            <p style="font-size: 16px; margin-bottom: 24px; color: var(--color-text-secondary);">${service.description}</p>
        </div>
        
        <div class="modal-section">
            <h3>🎯 Key Features</h3>
            <ul>
                ${service.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>🚀 Installation & Setup</h3>
            <ul>
                ${service.installation.map(step => `<li>${step}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>💼 Common Use Cases</h3>
            <ul>
                ${service.use_cases.map(useCase => `<li>${useCase}</li>`).join('')}
            </ul>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('serviceModal').classList.remove('active');
}

function populateKubernetesConcepts() {
    const grid = document.getElementById('k8sConcepts');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    appData.kubernetes.concepts.forEach(concept => {
        const conceptCard = document.createElement('div');
        conceptCard.className = 'concept-card';
        conceptCard.innerHTML = `
            <h4>${concept.name}</h4>
            <p>${concept.desc}</p>
        `;
        
        grid.appendChild(conceptCard);
    });
}

function populateLinuxSections() {
    const container = document.getElementById('linuxSections');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.linux.topics.forEach((topic, index) => {
        const section = document.createElement('div');
        section.className = 'linux-section';
        
        const header = document.createElement('div');
        header.className = 'linux-section-header';
        header.innerHTML = `
            <h3>${topic.name}</h3>
            <span>⌄</span>
        `;
        
        const content = document.createElement('div');
        content.className = 'linux-section-content';
        
        if (topic.name === 'Package Management') {
            content.innerHTML = `
                <div class="package-tabs">
                    <button class="package-tab active" onclick="showPackageTab('ubuntu', ${index})">Ubuntu/Debian</button>
                    <button class="package-tab" onclick="showPackageTab('rhel', ${index})">RHEL/CentOS</button>
                </div>
                <div class="commands-list" id="ubuntu-commands-${index}">
                    ${topic.ubuntu.map(cmd => `
                        <div class="command-item">
                            <code>${cmd.split(' - ')[0]}</code>
                            <span>${cmd.split(' - ')[1]}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="commands-list hidden" id="rhel-commands-${index}">
                    ${topic.rhel.map(cmd => `
                        <div class="command-item">
                            <code>${cmd.split(' - ')[0]}</code>
                            <span>${cmd.split(' - ')[1]}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            content.innerHTML = `
                <div class="commands-list">
                    ${topic.commands.map(cmd => `
                        <div class="command-item">
                            <code>${cmd.split(' - ')[0]}</code>
                            <span>${cmd.split(' - ')[1]}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        header.addEventListener('click', () => {
            content.classList.toggle('active');
            const arrow = header.querySelector('span');
            arrow.style.transform = content.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
        });
        
        section.appendChild(header);
        section.appendChild(content);
        container.appendChild(section);
    });
}

function showPackageTab(type, sectionIndex) {
    const tabs = document.querySelectorAll('.package-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    event.target.classList.add('active');
    
    const ubuntuCommands = document.getElementById(`ubuntu-commands-${sectionIndex}`);
    const rhelCommands = document.getElementById(`rhel-commands-${sectionIndex}`);
    
    if (type === 'ubuntu') {
        ubuntuCommands.classList.remove('hidden');
        rhelCommands.classList.add('hidden');
    } else {
        ubuntuCommands.classList.add('hidden');
        rhelCommands.classList.remove('hidden');
    }
}

function showTab(section, tabName) {
    // Update tab buttons
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update tab content
    const tabPanes = document.querySelectorAll('.tab-pane');
    tabPanes.forEach(pane => pane.classList.remove('active'));
    
    const targetPane = document.getElementById(`${section}-${tabName}`);
    if (targetPane) {
        targetPane.classList.add('active');
    }
}

function copyToClipboard(button) {
    const codeBlock = button.closest('.code-block').querySelector('pre code');
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.textContent;
        button.textContent = '✓';
        button.style.color = 'var(--color-success)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.color = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        const originalText = button.textContent;
        button.textContent = '✓';
        button.style.color = 'var(--color-success)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.color = '';
        }, 2000);
    });
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('serviceModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        document.getElementById('sidebar').classList.remove('active');
    }
});

// Add smooth scrolling to anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
        document.getElementById('sidebar').classList.remove('active');
    }
});