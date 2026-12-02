const account = 'https://github.com/fabiobanyu/';
const projects = [
  ['Hoya AI Vision','Computer vision','MBKM · BRIN','project-hoya','Dari foto daun ke identifikasi spesies dan gejala penyakit.','Dalam kerja praktik bersama tim ITERA di BRIN, saya mengerjakan model ResNet-50 dan DenseNet-121 serta integrasinya ke aplikasi web. Dari satu gambar, sistem memprediksi kondisi daun dan spesies Hoya.','Hoya-Leaf-Disease-Detection'],
  ['Klasifikasi perjalanan DataVers','Machine learning','Kompetisi · UGM','project-datavers','Membaca pola perjalanan dari lebih dari empat juta rekaman ride-hailing.','Bersama Labo John Noel Napitupulu dalam tim Adyatama Fighters, saya mengolah fitur geospasial untuk mengklasifikasikan perjalanan. Kami memakai LightGBM dan membatasi ukuran model agar sesuai dengan ketentuan kompetisi.','DataVers-Competition-Lightgbm-Model'],
  ['Temu kembali suara burung','Bioakustik','Tugas akhir · ITERA','project-audio','Mencari rekaman burung yang serupa di tengah derau lingkungan tropis.','Dalam tugas akhir DSIC-2706, saya menguji ketahanan representasi audio beku saat rekaman burung bercampur dengan derau kampus. Sampul proyek ini menggunakan spektrogram dari rekaman lapangan di Embung F ITERA.','DSIC-2706'],
];
// A plate is an editorial illustration. A cert is a scan, PDF rendering or completion badge.
const records = [
  ['DataVers ANAVA #20','Akademik','2026','cert-datavers','Peserta kompetisi DataVers yang diselenggarakan HIMASTA FMIPA Universitas Gadjah Mada.'],
  ['GAMMAFEST Data Science Competition','Akademik','2025','cert-gammafest','Peserta kompetisi sains data GAMMAFEST, Himpunan Mahasiswa Profesi Gamma Sigma Beta IPB University.'],
  ['ASEAN Data Science Explorers','Akademik','2024','cert-asean-ds','Peserta pelatihan SAP Analytics Cloud dan SAP Build Apps dalam ASEAN Data Science Explorers Enablement Session.'],
  ['Fundamental Data Science','Akademik','2024','cert-ds-fundamental','Menyelesaikan kelas Fundamental Data Science di Coding Studio.'],
  ['LKMM-TM III ITERA','Kegiatan','2025','cert-lkmm-tm','Peserta Latihan Keterampilan Manajemen Mahasiswa Tingkat Menengah III ITERA pada 14–15 November 2025.'],
  ['Sains Data Mengabdi, Purwotani','Kegiatan','2025','cert-sdm-2025','Ketua Divisi Research and Development dalam kegiatan pengabdian masyarakat di Desa Purwotani.'],
  ['Fundamental Python','Akademik','2024','cert-python-fundamental','Menyelesaikan kelas Fundamental Python di Coding Studio.'],
  ['Introduction to Generative AI','Akademik','2024','cert-google-cloud','Lencana penyelesaian pelatihan Introduction to Generative AI dari Google Cloud.'],
  ['Cogito National Competition 5.0','Akademik','2024','cert-cnc','Peserta webinar roadshow Cogito National Competition 5.0 tentang pendidikan kolaboratif, inovasi, dan kreasi.'],
  ['One Step Closer 5.0 with Bank Indonesia','Akademik','2025','cert-genbi','Peserta kegiatan One Step Closer bersama Generasi Baru Indonesia (GenBI).'],
  ['Mondial English League','Akademik','2022','cert-debate','Peserta kompetisi debat bahasa Inggris Sekolah Mondial pada 4–6 Maret 2022.'],
  ['National Schools Debating Championship','Akademik','2022','plate-1','Mengikuti kegiatan debat bahasa Inggris NSDC dari Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI.'],
  ['Working Abroad','Akademik','2026','plate-10','Webinar tentang bekerja di luar negeri yang diselenggarakan Program Studi Sains Data ITERA.'],
  ['PII Inovasi ITERA','Kegiatan','2025','plate-12','Staf magang PII Inovasi ITERA pada Juli–November 2025.'],
  ['BPA Sains Data 2023','Kegiatan','Sejak 2024','plate-13','Penanggung jawab akademik Badan Pengurus Angkatan Sains Data 2023 sejak Mei 2024.'],
  ['Project Sains Data ITERA','Kegiatan','2024','plate-14','Ketua Divisi Hubungan Masyarakat pada Maret–Juni 2024.'],
  ['Sains Data Mengabdi, Way Galih','Kegiatan','2024','cert-sdm-2024','Relawan pengabdian masyarakat di Desa Way Galih, Lampung Selatan.'],
  ['Research and Development HMSD','Kegiatan','2025–2026','plate-16','Staf Research and Development HMSD Adyatama ITERA pada Januari 2025–Januari 2026.'],
  ['First Gathering Sains Data','Kegiatan','2025','plate-18','Sekretaris Jenderal First Gathering Sains Data pada Februari–Agustus 2025.'],
  ['DateraQuest Competition 1.0','Kegiatan','2025','plate-19','Ketua Subdivisi Dashboard Interaktif pada Juni–Desember 2025.'],
  ['LKMM-TD V ITERA','Kegiatan','2025','plate-21','Peserta Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar V ITERA pada April 2025.'],
  ['Akademik dan Keprofesian HMSD','Kegiatan','2026','plate-22','Kepala Departemen Akademik dan Keprofesian HMSD Adyatama ITERA sejak Februari 2026.'],
  ['Pengajar Sains Data, DAMPAK','Kegiatan','2025','cert-dampak-ssd','Pemateri kegiatan DAMPAK HMSD Adyatama ITERA.'],
  ['Asisten Praktikum PKS II','Kegiatan','2025','cert-pks2','Asisten Praktikum Pengantar Komputer dan Software II di Laboratorium Komputer ITERA, semester genap 2024/2025.'],
  ['Asisten Praktikum PKS I','Kegiatan','2024','cert-pks1','Asisten Praktikum Pengantar Komputer dan Software I di Laboratorium Komputer ITERA, semester gasal 2024/2025.'],
];
const repositories = [
  ['Segmentasi pelanggan dengan DBSCAN','Customer-Personality-Segmentation-DBSCAN-DAMIN'],
  ['Dashboard rekrutmen BPH HMSD','Dashboard-Staff-BPH-Recruitment-HMSD-Adyatama-ITERA-2026'],
  ['Klasifikasi profit Superstore','Superstore-Profit-Classification-AI'],
  ['Mobilitas mahasiswa dengan rantai Markov','Student-Mobility-Markov-Chain-Stochastic'],
  ['Riset harga rumah dan gaji','Gaji-3-juta-bisa-beli-rumah-prediksi'],
  ['Analisis statistik bootstrap','Bootstrap-Statistical-Analysis-Komstat'],
  ['Prediksi IP semester lima','Semester-5-IP-Prediction'],
  ['Prediksi IP semester enam','Semester-6-IP-Prediction'],
  ['Peramalan deret waktu perkeretaapian','Time-Series-Railway-Forecasting-Model'],
  ['Analisis kesetaraan gender SDG 5','Big-Data-Analysis-Gender-Equality-SDG5'],
  ['Capstone deep learning tim 22','capstone-dl-tim-22'],
  ['Prototipe R6 Analytics','r6-analytics-prototype'],
  ['Tugas besar algoritma pemrograman','Tugas-Besar-Alpro-SSD-RND'],
  ['Kumpulan tugas kuliah','Tugas-Tugas-kuliah'],
  ['Portofolio web terdahulu','Fabio-Banyu-Cyto'],
  ['Website portofolio Astro','Website-Portofolio-Fabio'],
];
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const picture = (file,title) => '<span class="art"><img loading="lazy" src="/folio/'+file+'.webp" alt="'+escape(title)+'"></span>';
export const projectCards = projects.map(([title,field,type,file,summary,detail,repo]) => `
  <button type="button" class="projectCard" data-detail="${escape(detail)}" data-link="${account+repo}" data-label="${type}">
    ${picture(file,title)}<span class="cardmeta"><span class="meta">${field}</span><span class="meta">2026</span></span>
    <h3>${title}</h3><p>${summary}</p>
  </button>`).join('');
export const archiveCards = records.map(([title,category,year,file,detail]) => {
  const illustrated=file.startsWith('plate-');
  const label=illustrated?'Ilustrasi':file==='cert-google-cloud'?'Lencana asli':'Sertifikat asli';
  return `<button type="button" class="archiveCard ${illustrated?'illustrated':''}" data-group="${category}" data-label="${label} · ${year}" data-detail="${escape(detail)}">
    ${picture(file,label+' — '+title)}<span class="cardmeta"><span class="kind">${label}</span><span class="meta">${year}</span></span><h3>${escape(title)}</h3>
  </button>`;
}).join('');
export const repoLinks = repositories.map(([title,repo])=>`<li><a href="${account+repo}" target="_blank" rel="noopener noreferrer">${title}</a></li>`).join('');
