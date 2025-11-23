// Patient Management System
class PatientManager {
    constructor() {
        this.patients = this.loadFromStorage();
        this.currentEditId = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderTable();
        this.updateStats();
        this.loadSampleData();
    }

    setupEventListeners() {
        // Form submission
        document.getElementById('patient-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });

        // Reset form
        document.getElementById('reset-form').addEventListener('click', () => {
            this.resetForm();
        });

        // Cancel edit
        document.getElementById('cancel-edit').addEventListener('click', () => {
            this.cancelEdit();
        });

        // Search functionality
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.searchPatients(e.target.value);
        });

        // Filter by gender
        document.getElementById('filter-gender').addEventListener('change', (e) => {
            this.filterByGender(e.target.value);
        });

        // Export data
        document.getElementById('export-btn').addEventListener('click', () => {
            this.exportData();
        });

        // Import data
        document.getElementById('import-btn').addEventListener('click', () => {
            this.showImportModal();
        });

        // Modal close buttons
        document.getElementById('close-modal').addEventListener('click', () => {
            this.closeModal('patient-modal');
        });

        document.getElementById('close-import-modal').addEventListener('click', () => {
            this.closeModal('import-modal');
        });

        document.getElementById('cancel-import').addEventListener('click', () => {
            this.closeModal('import-modal');
        });

        document.getElementById('confirm-import').addEventListener('click', () => {
            this.importData();
        });

        // Close modal when clicking outside
        document.getElementById('patient-modal').addEventListener('click', (e) => {
            if (e.target.id === 'patient-modal') {
                this.closeModal('patient-modal');
            }
        });

        document.getElementById('import-modal').addEventListener('click', (e) => {
            if (e.target.id === 'import-modal') {
                this.closeModal('import-modal');
            }
        });
    }

    generateMedicalRecordNumber() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `RM${year}${month}${day}${random}`;
    }

    handleFormSubmit() {
        const form = document.getElementById('patient-form');
        const formData = new FormData(form);
        const patientData = Object.fromEntries(formData.entries());

        // Validation
        if (!patientData.patientName || !patientData.patientAge || !patientData.patientGender || !patientData.patientSymptoms) {
            this.showNotification('Mohon lengkapi semua field yang wajib diisi', 'error');
            return;
        }

        if (this.currentEditId) {
            // Update existing patient
            this.updatePatient(this.currentEditId, patientData);
        } else {
            // Add new patient
            patientData.medicalRecordNumber = this.generateMedicalRecordNumber();
            patientData.id = Date.now().toString();
            patientData.createdAt = new Date().toISOString();
            this.addPatient(patientData);
        }

        this.resetForm();
        this.renderTable();
        this.updateStats();
    }

    addPatient(patientData) {
        this.patients.push(patientData);
        this.saveToStorage();
        this.showNotification('Data pasien berhasil ditambahkan', 'success');
    }

    updatePatient(id, patientData) {
        const index = this.patients.findIndex(p => p.id === id);
        if (index !== -1) {
            this.patients[index] = { ...this.patients[index], ...patientData };
            this.saveToStorage();
            this.showNotification('Data pasien berhasil diperbarui', 'success');
        }
    }

    deletePatient(id) {
        if (confirm('Apakah Anda yakin ingin menghapus data pasien ini?')) {
            this.patients = this.patients.filter(p => p.id !== id);
            this.saveToStorage();
            this.renderTable();
            this.updateStats();
            this.showNotification('Data pasien berhasil dihapus', 'success');
        }
    }

    editPatient(id) {
        const patient = this.patients.find(p => p.id === id);
        if (patient) {
            this.currentEditId = id;
            
            // Populate form
            document.getElementById('medical-record-number').value = patient.medicalRecordNumber;
            document.getElementById('patient-name').value = patient.patientName;
            document.getElementById('patient-age').value = patient.patientAge;
            document.getElementById('patient-gender').value = patient.patientGender;
            document.getElementById('patient-symptoms').value = patient.patientSymptoms;
            document.getElementById('patient-phone').value = patient.patientPhone || '';
            document.getElementById('patient-address').value = patient.patientAddress || '';
            
            // Update UI
            document.getElementById('form-title').textContent = 'Edit Data Pasien';
            document.getElementById('submit-btn').innerHTML = '<i class="fas fa-edit mr-2"></i>Update Data';
            document.getElementById('cancel-edit').classList.remove('hidden');
            
            // Scroll to form
            document.getElementById('patient-form').scrollIntoView({ behavior: 'smooth' });
        }
    }

    viewPatientDetails(id) {
        const patient = this.patients.find(p => p.id === id);
        if (patient) {
            const modalContent = document.getElementById('modal-content');
            modalContent.innerHTML = `
                <div class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Nomor RM</label>
                            <p class="text-gray-900">${patient.medicalRecordNumber}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Tanggal Registrasi</label>
                            <p class="text-gray-900">${new Date(patient.createdAt).toLocaleDateString('id-ID')}</p>
                        </div>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                        <p class="text-gray-900">${patient.patientName}</p>
                    </div>
                    
                    <div class="grid grid-cols-3 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Usia</label>
                            <p class="text-gray-900">${patient.patientAge} tahun</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Jenis Kelamin</label>
                            <p class="text-gray-900">${patient.patientGender}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Nomor Telepon</label>
                            <p class="text-gray-900">${patient.patientPhone || '-'}</p>
                        </div>
                    </div>
                    
                    ${patient.patientAddress ? `
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Alamat</label>
                        <p class="text-gray-900">${patient.patientAddress}</p>
                    </div>
                    ` : ''}
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Gejala/Keluhan</label>
                        <p class="text-gray-900 bg-gray-50 p-3 rounded-lg">${patient.patientSymptoms}</p>
                    </div>
                    
                    <div class="flex justify-end space-x-3 pt-4">
                        <button onclick="patientManager.editPatient('${patient.id}')" 
                                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                            <i class="fas fa-edit mr-2"></i>Edit Data
                        </button>
                        <button onclick="patientManager.deletePatient('${patient.id}')" 
                                class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                            <i class="fas fa-trash mr-2"></i>Hapus Data
                        </button>
                    </div>
                </div>
            `;
            
            this.showModal('patient-modal');
        }
    }

    resetForm() {
        document.getElementById('patient-form').reset();
        document.getElementById('medical-record-number').value = '';
        document.getElementById('form-title').textContent = 'Tambah Data Pasien Baru';
        document.getElementById('submit-btn').innerHTML = '<i class="fas fa-save mr-2"></i>Simpan Data';
        document.getElementById('cancel-edit').classList.add('hidden');
        this.currentEditId = null;
    }

    cancelEdit() {
        this.resetForm();
    }

    searchPatients(query) {
        const filteredPatients = this.patients.filter(patient => 
            patient.patientName.toLowerCase().includes(query.toLowerCase()) ||
            patient.medicalRecordNumber.toLowerCase().includes(query.toLowerCase()) ||
            patient.patientSymptoms.toLowerCase().includes(query.toLowerCase())
        );
        this.renderTable(filteredPatients);
    }

    filterByGender(gender) {
        if (gender) {
            const filteredPatients = this.patients.filter(patient => patient.patientGender === gender);
            this.renderTable(filteredPatients);
        } else {
            this.renderTable();
        }
    }

    renderTable(patientsToRender = null) {
        const patients = patientsToRender || this.patients;
        const tableBody = document.getElementById('patient-table-body');
        const noData = document.getElementById('no-data');

        if (patients.length === 0) {
            tableBody.innerHTML = '';
            noData.classList.remove('hidden');
            return;
        }

        noData.classList.add('hidden');
        
        tableBody.innerHTML = patients.map((patient, index) => `
            <tr class="table-row">
                <td class="px-6 py-4 text-sm text-gray-900">${index + 1}</td>
                <td class="px-6 py-4 text-sm font-mono text-blue-600">${patient.medicalRecordNumber}</td>
                <td class="px-6 py-4 text-sm text-gray-900 font-medium">${patient.patientName}</td>
                <td class="px-6 py-4 text-sm text-gray-900">${patient.patientAge} tahun</td>
                <td class="px-6 py-4 text-sm text-gray-900">${patient.patientGender}</td>
                <td class="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">${patient.patientSymptoms}</td>
                <td class="px-6 py-4 text-sm text-gray-900">${new Date(patient.createdAt).toLocaleDateString('id-ID')}</td>
                <td class="px-6 py-4 text-sm">
                    <div class="flex space-x-2">
                        <button onclick="patientManager.viewPatientDetails('${patient.id}')" 
                                class="text-blue-600 hover:text-blue-800 transition-colors"
                                title="Lihat Detail">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="patientManager.editPatient('${patient.id}')" 
                                class="text-green-600 hover:text-green-800 transition-colors"
                                title="Edit Data">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="patientManager.deletePatient('${patient.id}')" 
                                class="text-red-600 hover:text-red-800 transition-colors"
                                title="Hapus Data">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    updateStats() {
        const totalPatients = this.patients.length;
        const avgAge = totalPatients > 0 ? 
            Math.round(this.patients.reduce((sum, p) => sum + parseInt(p.patientAge), 0) / totalPatients) : 0;
        const todayVisits = this.patients.filter(p => {
            const today = new Date().toDateString();
            const patientDate = new Date(p.createdAt).toDateString();
            return today === patientDate;
        }).length;
        const criticalCases = this.patients.filter(p => 
            p.patientSymptoms.toLowerCase().includes('darurat') || 
            p.patientSymptoms.toLowerCase().includes('gawat')
        ).length;

        document.getElementById('total-patients').textContent = totalPatients;
        document.getElementById('avg-age').textContent = avgAge;
        document.getElementById('today-visits').textContent = todayVisits;
        document.getElementById('critical-cases').textContent = criticalCases;
    }

    exportData() {
        const dataStr = JSON.stringify(this.patients, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `data-pasien-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        this.showNotification('Data berhasil diexport', 'success');
    }

    showImportModal() {
        document.getElementById('import-file').value = '';
        this.showModal('import-modal');
    }

    importData() {
        const fileInput = document.getElementById('import-file');
        const file = fileInput.files[0];
        
        if (!file) {
            this.showNotification('Pilih file JSON terlebih dahulu', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                
                if (!Array.isArray(importedData)) {
                    throw new Error('Format data tidak valid');
                }

                // Validate imported data
                const validPatients = importedData.filter(patient => 
                    patient.medicalRecordNumber && 
                    patient.patientName && 
                    patient.patientAge && 
                    patient.patientGender && 
                    patient.patientSymptoms
                );

                if (validPatients.length === 0) {
                    throw new Error('Tidak ada data pasien yang valid');
                }

                // Merge with existing data (avoid duplicates)
                const existingMRNumbers = this.patients.map(p => p.medicalRecordNumber);
                const newPatients = validPatients.filter(p => !existingMRNumbers.includes(p.medicalRecordNumber));
                
                this.patients = [...this.patients, ...newPatients];
                this.saveToStorage();
                this.renderTable();
                this.updateStats();
                
                this.closeModal('import-modal');
                this.showNotification(`Berhasil import ${newPatients.length} data pasien`, 'success');
                
            } catch (error) {
                this.showNotification('Gagal import data: ' + error.message, 'error');
            }
        };
        reader.readAsText(file);
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }

    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.add('show');

        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    saveToStorage() {
        localStorage.setItem('patientsData', JSON.stringify(this.patients));
    }

    loadFromStorage() {
        const data = localStorage.getItem('patientsData');
        return data ? JSON.parse(data) : [];
    }

    loadSampleData() {
        if (this.patients.length === 0) {
            const sampleData = [
                {
                    id: '1',
                    medicalRecordNumber: 'RM20241123001',
                    patientName: 'Budi Santoso',
                    patientAge: '35',
                    patientGender: 'Laki-laki',
                    patientSymptoms: 'Sakit kepala berat, demam tinggi, dan mual selama 3 hari terakhir',
                    patientPhone: '081234567890',
                    patientAddress: 'Jl. Merdeka No. 123, Jakarta',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    medicalRecordNumber: 'RM20241123002',
                    patientName: 'Siti Nurhaliza',
                    patientAge: '28',
                    patientGender: 'Perempuan',
                    patientSymptoms: 'Nyeri perut bagian bawah, muntah, dan tidak nafsu makan',
                    patientPhone: '082345678901',
                    patientAddress: 'Jl. Sudirman No. 45, Jakarta',
                    createdAt: new Date(Date.now() - 86400000).toISOString()
                },
                {
                    id: '3',
                    medicalRecordNumber: 'RM20241123003',
                    patientName: 'Ahmad Rahman',
                    patientAge: '42',
                    patientGender: 'Laki-laki',
                    patientSymptoms: 'Sesak napas, batuk kering, dan nyeri dada saat bernapas dalam',
                    patientPhone: '083456789012',
                    patientAddress: 'Jl. Gatot Subroto No. 67, Jakarta',
                    createdAt: new Date(Date.now() - 172800000).toISOString()
                },
                {
                    id: '4',
                    medicalRecordNumber: 'RM20241123004',
                    patientName: 'Dewi Lestari',
                    patientAge: '31',
                    patientGender: 'Perempuan',
                    patientSymptoms: 'Ruam di seluruh tubuh, gatal berlebihan, dan demam ringan',
                    patientPhone: '084567890123',
                    patientAddress: 'Jl. Thamrin No. 89, Jakarta',
                    createdAt: new Date(Date.now() - 259200000).toISOString()
                },
                {
                    id: '5',
                    medicalRecordNumber: 'RM20241123005',
                    patientName: 'Rizki Pratama',
                    patientAge: '19',
                    patientGender: 'Laki-laki',
                    patientSymptoms: 'Cedera olahraga pada lutut kanan, bengkak dan nyeri saat digerakkan',
                    patientPhone: '085678901234',
                    patientAddress: 'Jl. Kuningan No. 12, Jakarta',
                    createdAt: new Date(Date.now() - 345600000).toISOString()
                }
            ];
            
            this.patients = sampleData;
            this.saveToStorage();
        }
    }
}

// Initialize the patient manager
const patientManager = new PatientManager();

// Additional utility functions
document.addEventListener('DOMContentLoaded', function() {
    // Set initial medical record number
    if (!document.getElementById('medical-record-number').value) {
        document.getElementById('medical-record-number').value = patientManager.generateMedicalRecordNumber();
    }

    // Auto-generate medical record number when form is reset
    document.getElementById('reset-form').addEventListener('click', function() {
        setTimeout(() => {
            if (!patientManager.currentEditId) {
                document.getElementById('medical-record-number').value = patientManager.generateMedicalRecordNumber();
            }
        }, 100);
    });

    // Add loading states to buttons
    document.querySelectorAll('button[type="submit"]').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.form && this.form.checkValidity()) {
                this.classList.add('loading');
                setTimeout(() => {
                    this.classList.remove('loading');
                }, 1000);
            }
        });
    });

    // Add smooth scrolling for better UX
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

    // Add input formatting
    document.getElementById('patient-phone').addEventListener('input', function(e) {
        let value = e.target.value.replace(/[^0-9]/g, '');
        if (value.startsWith('0')) {
            value = value.slice(0, 15);
        }
        e.target.value = value;
    });

    document.getElementById('patient-age').addEventListener('input', function(e) {
        const value = parseInt(e.target.value);
        if (value > 150) {
            e.target.value = 150;
        }
        if (value < 0) {
            e.target.value = 0;
        }
    });

    // Add form validation styling
    const inputs = document.querySelectorAll('input[required], select[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.classList.add('border-red-300');
                this.classList.remove('border-gray-300');
            } else {
                this.classList.remove('border-red-300');
                this.classList.add('border-green-300');
            }
        });

        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.classList.remove('border-red-300');
                this.classList.add('border-green-300');
            }
        });
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + S to save form
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            const form = document.getElementById('patient-form');
            if (form) {
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn && !submitBtn.disabled) {
                    submitBtn.click();
                }
            }
        }

        // Escape to close modals
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.show');
            if (openModal) {
                patientManager.closeModal(openModal.id);
            }
        }
    });

    // Add print functionality
    window.printPatientData = function(patientId) {
        const patient = patientManager.patients.find(p => p.id === patientId);
        if (patient) {
            const printContent = `
                <html>
                <head>
                    <title>Data Pasien - ${patient.patientName}</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; }
                        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #2563EB; padding-bottom: 20px; }
                        .field { margin-bottom: 15px; }
                        .label { font-weight: bold; margin-bottom: 5px; }
                        .value { padding: 5px 0; }
                        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1>RS SEJAHTERA</h1>
                        <p>Data Pasien</p>
                    </div>
                    
                    <div class="grid">
                        <div class="field">
                            <div class="label">Nomor Rekam Medis</div>
                            <div class="value">${patient.medicalRecordNumber}</div>
                        </div>
                        <div class="field">
                            <div class="label">Tanggal Registrasi</div>
                            <div class="value">${new Date(patient.createdAt).toLocaleDateString('id-ID')}</div>
                        </div>
                    </div>
                    
                    <div class="field">
                        <div class="label">Nama Lengkap</div>
                        <div class="value">${patient.patientName}</div>
                    </div>
                    
                    <div class="grid">
                        <div class="field">
                            <div class="label">Usia</div>
                            <div class="value">${patient.patientAge} tahun</div>
                        </div>
                        <div class="field">
                            <div class="label">Jenis Kelamin</div>
                            <div class="value">${patient.patientGender}</div>
                        </div>
                    </div>
                    
                    ${patient.patientPhone ? `
                    <div class="field">
                        <div class="label">Nomor Telepon</div>
                        <div class="value">${patient.patientPhone}</div>
                    </div>
                    ` : ''}
                    
                    ${patient.patientAddress ? `
                    <div class="field">
                        <div class="label">Alamat</div>
                        <div class="value">${patient.patientAddress}</div>
                    </div>
                    ` : ''}
                    
                    <div class="field">
                        <div class="label">Gejala/Keluhan</div>
                        <div class="value">${patient.patientSymptoms}</div>
                    </div>
                </body>
                </html>
            `;
            
            const printWindow = window.open('', '_blank');
            printWindow.document.write(printContent);
            printWindow.document.close();
            printWindow.print();
        }
    };
});