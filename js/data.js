/* ==========================================================================
   DATA STORE & SHARED UTILITIES — Single Source of Truth (Zero Duplication)
   ========================================================================== */
(function (global) {
  'use strict';

  const App = (global.PortfolioApp = global.PortfolioApp || {});

  App.utils = {
    escapeHtml: function (str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
  };

  App.a11y = {
    trapFocus: function (container, event) {
      const focusables = container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  App.data = {
    profile: {
      name: 'Muhammad Fadillah Fachmi',
      role: 'Platform Engineer & System Infrastructure Engineer',
      location: 'Pamulang, Tangerang Selatan, Indonesia',
      links: {
        github: 'https://github.com/fachmi1407',
        linkedin: 'https://www.linkedin.com/in/fachmy-fadillah-562965240/',
        website: 'https://fachmi1407.github.io/cv-fachmi/'
      },
      contactEncoded: {
        emailUser: 'fachmy.analisprogram',
        emailDomain: 'gmail.com',
        emailMasked: 'f*****m@gmail.com',
        phoneParts: ['0857', '1413', '4580'],
        phoneMasked: '0857-****-4580'
      }
    },

    skills: [
      {
        id: 'devops-infra',
        label: 'DevOps & Infrastructure',
        shortLabel: 'DevOps & Infra',
        items: [
          'Docker',
          'Kubernetes',
          'Red Hat OpenShift',
          'GitLab CI/CD',
          'Helm',
          'Argo CD (Basic)',
          'Ansible & Playbook Automation',
          'Zabbix 7 Enterprise Monitoring & ODBC',
          'MCP Zabbix 7 Read-Only (Model Context Protocol)',
          'Grafana 13 Dashboards & Alerting',
          'Elasticsearch, Logstash, Kibana & Filebeat (ELK Stack)',
          'Elastic APM & Observability',
          'Prometheus & Exporters',
          'PostgreSQL + TimescaleDB & ClickHouse (Time-Series/Tiering)',
          'Linux Server Administration (RHEL, Ubuntu, CentOS)',
          'Windows Server Administration',
          'Proxmox VE',
          'Monitoring & Production Maintenance',
          'Server Installation & Configuration',
          'RAID Configuration & Storage Integration (NAS/SAN)',
          'Server Hardware Troubleshooting & Maintenance',
          'Web Server Configuration (Nginx, Apache, IIS)',
          'SSL Certificate Installation & Management',
          'Virtualization & Infrastructure Management',
          'Backup & Restore Basic Administration'
        ]
      },
      {
        id: 'qa',
        label: 'Quality Assurance',
        shortLabel: 'Quality Assurance',
        items: [
          'Unit Testing',
          'SIT (System Integration Testing)',
          'UAT (User Acceptance Testing)',
          'Regression Testing',
          'Performance Testing',
          'Penetration Testing (Red Team & Blue Team)',
          'Automation Scripting (Bash Shell, PowerShell .ps1, Ansible)',
          'Test Documentation & Reporting',
          'API Troubleshooting'
        ]
      },
      {
        id: 'programming-tools',
        label: 'Programming & Tools',
        shortLabel: 'Programming & Tools',
        items: [
          'Kotlin (Basic)',
          'Bash Shell Automation Scripting',
          'PowerShell (.ps1) & Windows Automation',
          'Python (Automation & Data Archiver)',
          'LAMP Stack',
          'XAMPP',
          'Git / GitLab',
          'PHP, YAML, JavaScript, HTML, CSS, XML, JSON, SQL',
          'Technical Documentation, SOP & Runbook',
          'AI-Assisted Development'
        ]
      },
      {
        id: 'network-security',
        label: 'Network & Security',
        shortLabel: 'Network & Security',
        items: [
          'TCP/IP Networking',
          'Subnetting & IP Addressing',
          'Switch Hardening & NAC Implementation (Huawei)',
          'Firewall Rules & Security Policy',
          'IPTables / Basic Firewall Configuration',
          'NAT (Network Address Translation)',
          'Static & Basic Dynamic Routing',
          'DNS Configuration & Troubleshooting',
          'Reverse Proxy & Load Balancer Configuration',
          'VPN Basic Configuration',
          'Network Troubleshooting & Connectivity Analysis',
          'Log Monitoring & Incident Analysis'
        ]
      }
    ],

    projects: [
      {
        id: 'bri-edm-dto-platform-2026',
        year: 'Jul 2026 – Sekarang',
        chartYear: '2026',
        featured: true,
        company: 'IYKRA',
        organization: 'PT Bank Rakyat Indonesia (Persero) Tbk (BRI) — Group EDM (Enterprise Data Management), Divisi DTO (Data Platform Engineering)',
        role: 'Platform Engineer',
        category: 'devops-cloud',
        categoryLabel: 'Platform & Observability',
        title: 'Taskforce Monitoring Data Platform — BRI (EDM · DTO)',
        outcome: '134 Host MSSQL · Queue -100% · ELK Green',
        summary: 'Platform Engineering pada proyek Taskforce Monitoring Data Platform di BRI (Group EDM, Divisi DTO) melalui IYKRA — mencakup arsitektur observability Zabbix 7, Grafana 13, Elasticsearch/ELK & APM, otomasi Ansible/Bash/PowerShell, serta tata kelola SOP.',
        challenge: 'Menstabilkan dan menskalakan platform observability enterprise berskala ratusan server database SQL Server, cluster Elasticsearch 10 node, Kafka Confluent, Apache NiFi, dan Cloudera dengan tantangan bottleneck query ODBC (>3 jam), thundering herd queue Zabbix (6.053 item), disk Warm Tier >85%, serta Elastic APM field explosion.',
        solution: 'Membangun ulang template Zabbix MSSQL ODBC v2.0.1 anti-blocking, mengoptimasi ILM Policy & pipeline Logstash/Filebeat HA, mengintegrasikan dashboard terpusat Grafana 13 + alerting anti-spam (WhatsApp & MS Teams), serta mengotomasi deployment agent & inventory menggunakan Ansible, Bash/PowerShell, dan Zabbix JSON-RPC API.',
        architectureNodes: [
          'SQL Server / Kafka / NiFi / Cloudera',
          'Zabbix 7 & Filebeat / Logstash HA',
          'Elasticsearch 8 & MySQL / TSDB',
          'Grafana 13 & Alert WA / Teams'
        ],
        responsibilities: [
          'Merancang & rollout Template Zabbix MSSQL General by ODBC (v1.0–v2.0.1) lintas SQL Server 2008 R2–2019+ ke 134 host produksi (audit konektivitas 541 host), memangkas query index recommendation dari >3 jam menjadi ~1,5 menit dan menurunkan antrean zabbix[queue,10m] dari 6.053 menjadi 0 (-100%).',
          'Mengelola & memperluas cluster Elasticsearch 8.14.3 (10 node Hot/Warm, 3 Logstash HA, Kibana, APM) serta standardisasi pipeline ingesti log Kafka Confluent (Broker & Connect), Apache NiFi, dan Cloudera (12 node).',
          'Mengoptimasi ILM Policy Warm Tier (hemat 65%–81% per index, membebaskan ~463 GB Hot Tier, utilisasi disk Warm turun dari >85% ke rata-rata ~73%) dan menangani insiden Elastic APM Field Explosion serta audit volume trace (4,25 miliar dokumen / 1,28 TB).',
          'Memimpin migrasi 218 dashboard & ratusan datasource Grafana (v9 ke v12/v13), membangun dashboard terpusat (Database Observability, Elasticsearch 34 panel, Operational Tools 7 tab, Zabbix Health 613+ NVPS), serta merancang Grafana Alert Rules WhatsApp & MS Teams Adaptive Card v1.5 anti-spam.',
          'Mengembangkan otomasi Ansible Playbook (Filebeat & Elasticsearch Exporter air-gapped), skrip Bash/PowerShell untuk migrasi Zabbix Agent 2 v7.0.32 (Linux/Windows), bulk template linking via Zabbix JSON-RPC API, firewall scanner paralel 541 host, membangun & mengintegrasikan MCP Zabbix 7 Read-Only untuk audit live operasional secara aman, serta arsitektur Hot/Warm/Cold Storage (TimescaleDB/ClickHouse + Python Archiver).',
          'Menyusun dan memelihara 44+ dokumen SOP, POK, Runbook Insiden, dan Laporan Monitoring Bulanan Taskforce DTO di Confluence dan Bitbucket.'
        ],
        stack: [
          'Zabbix 7',
          'MCP Zabbix 7 Read-Only',
          'Grafana 13',
          'Elasticsearch (ELK)',
          'Elastic APM',
          'Logstash & Filebeat',
          'Ansible',
          'SQL Server ODBC',
          'Bash / PowerShell / Python',
          'Prometheus',
          'Kafka / NiFi / Cloudera'
        ]
      },
      {
        id: 'btn-huawei-nac-2026',
        year: 'Jun – Jul 2026',
        chartYear: '2026',
        featured: true,
        organization: 'PT Bank Tabungan Negara (Persero) Tbk (Bank BTN) — Seluruh Kantor Cabang (KC, KCP, KCS, KSPC)',
        role: 'Infrastructure & Security Engineer',
        category: 'infrastructure',
        categoryLabel: 'Infrastructure & Security',
        title: 'Hardening & NAC Switch Huawei — Seluruh Kantor Cabang Bank BTN',
        outcome: '146 Switch · 358 Arsip Cabang',
        summary: 'Implementasi shutdown interface, security hardening, konfigurasi port NAC (Network Access Control), dan Port-Security MAC address sticky pada 146 switch Huawei kantor cabang Bank BTN beserta penataan arsip 358 folder (KC, KCP, KCS, KSPC) dalam 10 hari kerja (19 Juni – 01 Juli 2026).',
        challenge: 'Menerapkan pengamanan port switch (shutdown interface tidak aktif, autentikasi NAC, dan Port-Security untuk perangkat Server & ATM) secara konsisten pada 146 switch Huawei jaringan cabang Bank BTN dengan tetap menjaga pengecualian port trunk/khusus sesuai SOP dan tanpa anomali operasional.',
        solution: 'Menjalankan asesmen pra-implementasi & backup konfigurasi (verifikasi interface GE/MultiGE, trunk LLDP, ARP Server, dan MAC table ATM), eksekusi batch hardening & profil NAC disertai Port-Security MAC sticky dan pelabelan interface, pengujian pasca power-on, serta pengorganisasian dokumentasi pada 358 folder cabang didukung automation script (Bash Shell, PowerShell .ps1, Ansible).',
        architectureNodes: [
          'Asesmen & Backup (LLDP / ARP / MAC)',
          '146 Switch Huawei (Shutdown & NAC)',
          'Port-Security Sticky (Server & ATM)',
          'Verifikasi & 358 Arsip Cabang'
        ],
        responsibilities: [
          'Melaksanakan asesmen pra-implementasi, pencatatan interface down (GE/MultiGE), verifikasi trunk port via LLDP, identifikasi perangkat PC Server (ARP) & ATM (MAC table), serta backup konfigurasi awal sebelum perubahan.',
          'Mengeksekusi security hardening (shutdown interface tidak aktif dengan pengecualian port trunk & port khusus sesuai SOP) dan mengimplementasikan profil autentikasi NAC pada total 146 switch Huawei kantor cabang Bank BTN.',
          'Mengonfigurasi Port-Security dengan metode MAC address sticky serta pelabelan deskripsi interface untuk perangkat Server dan ATM, diikuti pengujian konektivitas, verifikasi pasca power-on, dan pemantauan stabilitas jaringan tanpa anomali.',
          'Memanfaatkan automation script (Bash Shell, PowerShell .ps1, dan Ansible) serta menata arsip konfigurasi dan dokumentasi teknis ke dalam 358 folder terstruktur (KC, KCP, KCS, KSPC) lengkap dengan laporan akhir dan rekomendasi audit berkala.'
        ],
        stack: [
          'Huawei Switch',
          'Network Access Control (NAC)',
          'Port-Security (MAC Sticky)',
          'Security Hardening',
          'LLDP / ARP Verification',
          'Bash Shell / PowerShell (.ps1) / Ansible',
          'Technical Documentation'
        ]
      },
      {
        id: 'ccms-v3-2026',
        year: 'Jan – Des 2026',
        chartYear: '2026',
        featured: true,
        role: 'DevOps Engineer',
        category: 'devops-cloud',
        categoryLabel: 'DevOps & Cloud',
        title: 'Maintenance Aplikasi Production CCMS Versi 3',
        outcome: 'Operasional Stabil & Siap Transisi v4',
        summary: 'Peran DevOps Engineer untuk maintenance berkelanjutan, monitoring operasional, patching, dan koordinasi deployment aplikasi production CCMS Versi 3 hingga Desember 2026.',
        challenge: 'Menjaga stabilitas operasional aplikasi enterprise production CCMS Versi 3 di tengah siklus patching, rilis enhancement, dan kesiapan menuju fase berikutnya.',
        solution: 'Menjalankan pemantauan operasional, troubleshooting insiden production, implementasi patch perbaikan bug, serta otomasi dan koordinasi deployment bersama tim development.',
        architectureNodes: ['Monitoring & Log', 'Triage & Patch', 'Dev Coordination', 'CCMS v3 Prod'],
        responsibilities: [
          'Maintenance aplikasi production CCMS Versi 3 untuk memastikan operasional berjalan stabil.',
          'Monitoring dan troubleshooting issue operasional pada environment production.',
          'Implementasi patch dan perbaikan bug untuk meningkatkan stabilitas aplikasi.',
          'Koordinasi dengan tim development untuk deployment update dan enhancement.'
        ],
        stack: ['DevOps & CI/CD', 'Production Support', 'Monitoring', 'Troubleshooting', 'Patch Management', 'Deployment']
      },
      {
        id: 'okd-openshift-2025',
        year: '2025',
        chartYear: '2025',
        featured: true,
        role: 'Infrastructure & DevOps Engineer',
        category: 'devops-cloud',
        categoryLabel: 'DevOps & Cloud',
        title: 'Deployment & Management of OKD (OpenShift Community Platform)',
        outcome: 'Cluster OKD & Pipeline Jenkins Terintegrasi',
        // Preserved internal client reference: PT Mitra Infosarana – PT Quadrant Solutions
        summary: 'Setup cluster OKD (OpenShift), integrasi CI/CD Jenkins OpenShift, dan analisis root cause workload container.',
        challenge: 'Menyiapkan platform container OKD untuk workload operasional sekaligus mengotomasi pipeline build-to-deploy serta mengatasi kegagalan pod.',
        solution: 'Instalasi & konfigurasi cluster OKD, integrasi pipeline CI/CD Jenkins dengan OpenShift, serta analisis akar masalah failed scheduling dan memory limit.',
        architectureNodes: ['Git Repo', 'Jenkins CI/CD', 'OKD OpenShift', 'App Workloads'],
        responsibilities: [
          'Setup & Instalasi OKD (OpenShift Community Platform).',
          'Deployment Aplikasi & Operational Workloads.',
          'Mengimplementasikan CI/CD pipeline menggunakan Jenkins integrated OpenShift.',
          'Menganalisa root cause dari aplikasi yang gagal (failed scheduling, memory limit).'
        ],
        stack: ['OKD / OpenShift', 'Kubernetes', 'Jenkins CI/CD', 'Linux', 'Container Troubleshooting']
      },
      {
        id: 'nextcloud-2025',
        year: '2025',
        chartYear: '2025',
        featured: true,
        role: 'System & Infrastructure Engineer',
        category: 'infrastructure',
        categoryLabel: 'Infrastructure',
        title: 'Implementasi Private Cloud Storage berbasis Nextcloud (EFSS)',
        outcome: 'Private Cloud EFSS & Nextcloud Talk On-Premise',
        // Preserved internal client reference: PT Mitra Infosarana – Klinik Suhada
        summary: 'Pembangunan Enterprise File Sync and Share (EFSS) on-premise di Ubuntu Server menggunakan Docker Compose dan Nextcloud Talk.',
        challenge: 'Menyediakan penyimpanan file kolaboratif internal beserta komunikasi tim secara on-premise dengan penyimpanan persisten yang aman.',
        solution: 'Penyiapan Ubuntu Server (update, firewall, kernel tuning), instalasi Docker Engine & Compose, penataan persistent storage Nextcloud, serta setup Nextcloud Talk.',
        architectureNodes: ['Ubuntu Server', 'Docker Compose', 'Nextcloud + Talk', 'Persistent Volume'],
        responsibilities: [
          'Menyiapkan Ubuntu Server (20.04/22.04) meliputi update, firewall, dan tuning kernel.',
          'Instalasi Docker Engine & Docker Compose sebagai environment utama.',
          'Membuat struktur folder persistent storage untuk container Nextcloud.',
          'Install Nextcloud Talk (Nextalk) untuk fitur chat, voice call, dan video meeting.'
        ],
        stack: ['Ubuntu Server', 'Docker Engine', 'Docker Compose', 'Nextcloud', 'Firewall & Kernel Tuning']
      },
      {
        id: 'pwa-pjpur-2024-2025',
        year: '2024–2025',
        chartYear: '2024',
        featured: true,
        role: 'DevOps & QA Engineer',
        category: 'devops-cloud',
        categoryLabel: 'DevOps & Cloud',
        title: 'PWA Replenishment PJPUR – Fase 1',
        outcome: 'Otomasi CI/CD GitLab & Validasi SIT/UAT',
        // Preserved internal client reference: PT Mitra Infosarana – BTN
        summary: 'Implementasi GitLab CI/CD backend & frontend, deployment dev-to-production, serta Unit Test, SIT, dan UAT modul PWA.',
        challenge: 'Mengotomasi rilis backend dan frontend PWA dari development ke production dengan validasi pengujian berjenjang.',
        solution: 'Membangun GitLab CI/CD pipeline disertai dokumentasi pipeline & source code serta eksekusi Unit Test, SIT, dan UAT sebelum deployment production.',
        architectureNodes: ['GitLab Repo', 'GitLab CI/CD', 'Unit / SIT / UAT', 'Dev & Prod'],
        responsibilities: [
          'Melakukan Unit Test, SIT, UAT untuk modul PWA.',
          'Implementasi CI/CD GitLab untuk backend & frontend.',
          'Deployment ke server development dan production.',
          'Dokumentasi pipeline & source code.'
        ],
        stack: ['GitLab CI/CD', 'PWA', 'SIT / UAT', 'Unit Testing', 'Deployment Automation']
      },
      {
        id: 'ccms-fase-3-2024',
        year: '2024',
        chartYear: '2024',
        featured: false,
        role: 'DevOps & QA Engineer',
        category: 'devops-cloud',
        categoryLabel: 'DevOps & Cloud',
        title: 'CCMS – Fase 3',
        // Preserved internal client reference: PT Mitra Infosarana – BTN
        summary: 'QA Testing (Unit, SIT, UAT), preventive & corrective maintenance, bug fixing, dan deployment CI/CD ke production.',
        responsibilities: [
          'QA Testing (Unit Test, SIT, UAT).',
          'Preventive & Corrective aplikasi CCMS.',
          'Bug Fixing & Production Support.',
          'Deployment CI/CD ke production.'
        ],
        stack: ['CI/CD', 'QA Testing', 'Production Support', 'Preventive Maintenance']
      },
      {
        id: 'ccms-fase-2-2023',
        year: '2023',
        chartYear: '2023',
        featured: false,
        role: 'QA & Programmer',
        category: 'qa-maintenance',
        categoryLabel: 'QA & Maintenance',
        title: 'CCMS – Fase 2',
        summary: 'Pengelolaan siklus QA untuk patch, bug fixing, dan peningkatan stabilitas proses release CCMS.',
        responsibilities: [
          'Mengelola siklus QA untuk patch dan perbaikan fitur CCMS.',
          'Menjalankan eksekusi tes dan validasi hasil untuk memastikan kualitas.',
          'Meningkatkan proses deployment dan stabilitas release.'
        ],
        stack: ['QA Lifecycle', 'Bug Fixing', 'Release Management', 'Validation']
      },
      {
        id: 'ccms-fase-1-prog-2022',
        year: '2022',
        chartYear: '2022',
        featured: false,
        role: 'Programmer',
        category: 'programming',
        categoryLabel: 'Programming',
        title: 'CCMS – Fase 1 (Development & Bug Fixing)',
        summary: 'Preventive & corrective issue, debugging, patching, dan penyiapan development environment CCMS.',
        responsibilities: [
          'Memperbaiki issue teknis dan bug pada lingkungan development CCMS.',
          'Melakukan debugging, patching, dan verifikasi fix.',
          'Mendukung tim dalam penyiapan environment dev yang stabil.'
        ],
        stack: ['Debugging', 'Patching', 'Development Environment', 'SQL / Web Stack']
      },
      {
        id: 'ccms-fase-1-qa-2021',
        year: '2021',
        chartYear: '2021',
        featured: false,
        role: 'QA Engineer',
        category: 'qa-maintenance',
        categoryLabel: 'QA & Maintenance',
        title: 'CCMS – Fase 1 (Quality Assurance)',
        summary: 'Eksekusi Unit Test, SIT, dan UAT untuk validasi fitur, deteksi regresi, serta pelaporan pengujian.',
        responsibilities: [
          'Menjalankan Unit Testing, System Integration Testing, dan User Acceptance Testing.',
          'Melakukan validasi fitur CCMS dan identifikasi regresi.',
          'Menyusun laporan test dan rekomendasi perbaikan.'
        ],
        stack: ['Unit Testing', 'SIT', 'UAT', 'Regression Testing', 'Test Reporting']
      },
      {
        id: 'cews-bmkg-2021',
        year: '2021',
        chartYear: '2021',
        featured: false,
        role: 'Programmer',
        category: 'programming',
        categoryLabel: 'Programming',
        title: 'CEWS BMKG (Portal & Map)',
        summary: 'Preventive & corrective maintenance CEWS Portal & Map serta dukungan integrasi data cuaca real-time.',
        responsibilities: [
          'Memperbaiki bug dan meningkatkan stabilitas portal serta peta BMKG.',
          'Mendukung integrasi data cuaca real-time dan visualisasi peta.',
          'Melakukan monitoring aplikasi dan perbaikan issue operasional.'
        ],
        stack: ['Web Portal', 'Real-Time Data Integration', 'Map Visualization', 'Application Monitoring']
      },
      {
        id: 'migrasi-unhan-2020',
        year: '2020',
        chartYear: '2020',
        featured: true,
        role: 'Infrastructure Engineer',
        category: 'infrastructure',
        categoryLabel: 'Infrastructure',
        title: 'Migrasi Aplikasi Perpustakaan Universitas Pertahanan (Windows Baremetal ke Proxmox HA & CentOS 7)',
        outcome: 'Windows Baremetal → Proxmox HA & CentOS 7',
        summary: 'Migrasi aplikasi dan database perpustakaan Universitas Pertahanan dari Windows Server baremetal ke infrastruktur Proxmox VE High Availability (HA) pada CentOS 7, memastikan aplikasi dan operasional berjalan dengan baik.',
        challenge: 'Memigrasikan layanan aplikasi dan database perpustakaan lintas platform dari Windows Server baremetal ke cluster Proxmox HA dan CentOS 7 tanpa mengganggu integritas data maupun kelangsungan layanan.',
        solution: 'Instalasi & konfigurasi Proxmox VE High Availability (HA), penyiapan VM aplikasi dan database berbasis CentOS 7, eksekusi migrasi penuh dari Windows Server baremetal, serta verifikasi stabilitas operasional pasca-migrasi.',
        architectureNodes: [
          'Windows Server Baremetal',
          'Proxmox VE HA Cluster',
          'VM App & DB (CentOS 7)',
          'Verifikasi & Operasional'
        ],
        responsibilities: [
          'Melakukan instalasi dan konfigurasi cluster Proxmox VE High Availability (HA) untuk infrastruktur virtualisasi produksi.',
          'Memigrasikan aplikasi dan database perpustakaan dari Windows Server baremetal ke environment CentOS 7.',
          'Memastikan aplikasi, layanan database, dan operasional harian perpustakaan berjalan stabil pasca-migrasi serta melakukan maintenance server.'
        ],
        stack: ['Proxmox VE HA', 'CentOS 7', 'Windows Server Baremetal', 'App & Database Migration', 'Linux Server']
      },
      {
        id: 'cews-bmkg-2020',
        year: '2020',
        chartYear: '2020',
        featured: false,
        role: 'Programmer',
        category: 'programming',
        categoryLabel: 'Programming',
        title: 'CEWS BMKG (Monitoring & Maintenance)',
        summary: 'Monitoring performa aplikasi CEWS, penanganan issue operasional, dan dokumentasi tindakan perbaikan.',
        responsibilities: [
          'Memantau performa aplikasi dan mendeteksi issue proaktif.',
          'Mengatasi masalah operasional dan menjaga aplikasi tetap berjalan.',
          'Mendokumentasikan masalah dan tindakan perbaikan.'
        ],
        stack: ['Application Monitoring', 'Troubleshooting', 'Technical Documentation']
      },
      {
        id: 'klimate-bmkg-2019',
        year: '2019',
        chartYear: '2019',
        featured: false,
        role: 'Junior Engineer',
        category: 'infrastructure',
        categoryLabel: 'Infrastructure',
        title: 'Klimate BMKG — Perawatan Rocks Cluster Server',
        summary: 'Perawatan hardware dan konfigurasi server cluster Rocks pada lingkungan produksi sistem monitoring.',
        responsibilities: [
          'Melakukan perawatan dan pengecekan hardware server cluster.',
          'Mendukung kestabilan lingkungan produksi untuk sistem monitoring.',
          'Menangani konfigurasi dan perbaikan pada server produksi.'
        ],
        stack: ['Rocks Cluster', 'Server Hardware Maintenance', 'Linux Production']
      }
    ],

    experienceByYear: [
      { year: '2019', count: 1 },
      { year: '2020', count: 2 },
      { year: '2021', count: 2 },
      { year: '2022', count: 1 },
      { year: '2023', count: 1 },
      { year: '2024', count: 2 },
      { year: '2025', count: 2 },
      { year: '2026', count: 3 }
    ],

    certifications: [
      {
        title: 'AWS Cloud Practitioner — SimuLearn',
        issuer: 'Amazon Web Services (SimuLearn)',
        year: '2026',
        category: 'cloud-containers',
        type: 'pdf',
        file: 'assets/certificates/aws-cloud-practitioner-simulearn-2026.pdf'
      },
      {
        title: 'Cisco Packet Tracer — Getting Started',
        issuer: 'Cisco Networking Academy',
        year: '2026',
        category: 'security-network',
        type: 'pdf',
        file: 'assets/certificates/cisco-packet-tracer-getting-started-2026.pdf'
      },
      {
        title: 'Introduction to Cybersecurity',
        issuer: 'Cisco Networking Academy',
        year: '2026',
        category: 'security-network',
        type: 'pdf',
        file: 'assets/certificates/cisco-introduction-to-cybersecurity-2026.pdf'
      },
      {
        title: 'ECESET N2KC',
        issuer: 'Prosperita',
        year: '2025',
        category: 'security-network',
        type: 'image',
        file: 'assets/certificates/prosperita-eceset-n2kc-2025.png'
      },
      {
        title: 'Red Hat Ansible Automation Platform: Seller',
        issuer: 'Red Hat',
        year: '2025',
        category: 'redhat',
        type: 'pdf',
        file: 'assets/certificates/redhat-ansible-automation-platform-seller-2025.pdf'
      },
      {
        title: 'Red Hat Portfolio: Foundational',
        issuer: 'Red Hat',
        year: '2025',
        category: 'redhat',
        type: 'pdf',
        file: 'assets/certificates/redhat-portfolio-foundational-2025.pdf'
      },
      {
        title: 'Red Hat OpenShift: Seller',
        issuer: 'Red Hat',
        year: '2025',
        category: 'redhat',
        type: 'pdf',
        file: 'assets/certificates/redhat-openshift-seller-2025.pdf'
      },
      {
        title: 'Red Hat Container Management: Seller',
        issuer: 'Red Hat',
        year: '2025',
        category: 'redhat',
        type: 'pdf',
        file: 'assets/certificates/redhat-container-management-seller-2025.pdf'
      },
      {
        title: 'Red Hat Container Management: Technical Seller',
        issuer: 'Red Hat',
        year: '2025',
        category: 'redhat',
        type: 'pdf',
        file: 'assets/certificates/redhat-container-management-technical-seller-2025.pdf'
      },
      {
        title: 'CKA — Certified Kubernetes Administrator with Practice Tests',
        issuer: 'KodeKloud',
        year: '2023',
        category: 'cloud-containers',
        type: 'pdf',
        file: 'assets/certificates/kodekloud-cka-kubernetes-administrator-2023.pdf'
      },
      {
        title: 'Certified Kubernetes Administrator (CKA) with Practice Tests',
        issuer: 'Udemy',
        year: '2023',
        category: 'cloud-containers',
        type: 'image',
        file: 'assets/certificates/udemy-cka-kubernetes-administrator-2023.jpg'
      },
      {
        title: 'RHCSA (EX200) — Red Hat Certified System Administrator',
        issuer: 'Udemy',
        year: '2022',
        category: 'redhat',
        type: 'pdf',
        file: 'assets/certificates/udemy-rhcsa-ex200-2022.pdf'
      },
      {
        title: 'Docker Mastery / Certificate Docker',
        issuer: 'Udemy',
        year: '2021',
        category: 'cloud-containers',
        type: 'pdf',
        file: 'assets/certificates/udemy-docker-certificate-2021.pdf'
      },
      {
        title: 'Kotlin Programming',
        issuer: 'Dicoding Indonesia',
        year: '2020',
        category: 'dev-db',
        type: 'pdf',
        file: 'assets/certificates/dicoding-kotlin-2020.pdf'
      },
      {
        title: 'MongoDB Basic',
        issuer: 'MongoDB University',
        year: '2020',
        category: 'dev-db',
        type: 'pdf',
        file: 'assets/certificates/mongodb-university-basic-2020.pdf'
      },
      {
        title: 'Android Development',
        issuer: 'Kominfo Digitalent',
        year: '2020',
        category: 'dev-db',
        type: 'pdf',
        file: 'assets/certificates/kominfo-android-development-2020.pdf'
      },
      {
        title: 'IBM Storwize Deep Dive Enablement for Pre-sales',
        issuer: 'IBM',
        year: '2019',
        category: 'cloud-containers',
        type: 'pdf',
        file: 'assets/certificates/ibm-storwize-deep-dive-2019.pdf'
      },
      {
        title: 'Code Development',
        issuer: 'Code Indonesia',
        year: '2019',
        category: 'dev-db',
        type: 'image',
        file: 'assets/certificates/code-indonesia-development-2019.jpg'
      }
    ]
  };
})(window);
